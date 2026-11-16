// Fluxos de usuário no protótipo: login e recuperação de senha.
// Cada teste abre uma variante de tela e age como uma pessoa agiria: preenche, clica e confere o que aparece.
// Valores de teste: o protótipo aceita qualquer contato válido; o código certo é 847291 e o expirado é 000000
// (constantes de ellena-hub/acesso.js). CPF e telefone abaixo são fictícios e válidos.
import { test, expect } from '@playwright/test';

const tela = (pasta, variante) => `/hub/handoff/${pasta}/telas/${variante}/screen.html`;
const CPF = '52998224725';
const CELULAR = '11987654321';
const NASCIMENTO = '15031990';
const CODIGO_OK = '847291';

// Campos com máscara: digitar tecla a tecla, como a pessoa faz, em vez de preencher de uma vez.
async function digitar(campo, texto) {
  await campo.click();
  await campo.pressSequentially(texto);
}

// O campo de código trata cada posição à parte: não aceita selecionar tudo nem limpar de uma vez.
// Para tentar de novo, a pessoa apaga os seis dígitos, um a um, e digita outro código.
async function apagar(campo) {
  for (let i = 0; i < 6; i++) await campo.press('Backspace');
}

test.describe('Login (ENT-01) @mobile', () => {
  test('enviar vazio mostra o erro de cada campo e não sai da tela @mobile', async ({ page }) => {
    await page.goto(tela('ENT-01-login', 'padrao'));
    await page.getByRole('button', { name: 'Entrar', exact: true }).click();
    await expect(page.getByText('Informe seu CPF ou e-mail.')).toBeVisible();
    await expect(page.getByText('Informe sua senha.')).toBeVisible();
    await expect(page).toHaveURL(/ENT-01-login\/telas\/padrao/);
  });

  test('CPF e senha válidos abrem o carregamento (ENT-02) @mobile', async ({ page }) => {
    await page.goto(tela('ENT-01-login', 'padrao'));
    await digitar(page.getByLabel('Número do seu CPF ou E-Mail'), CPF);
    await page.getByLabel('Senha', { exact: true }).fill('Qualquer@123');
    await page.getByRole('button', { name: 'Entrar', exact: true }).click();
    await expect(page).toHaveURL(/ENT-02-carregando-login/);
  });

  test('credenciais rejeitadas voltam ao login com o aviso e o CPF preenchido @mobile', async ({ page }) => {
    await page.goto(tela('ENT-01-login', 'padrao'));
    await digitar(page.getByLabel('Número do seu CPF ou E-Mail'), CPF);
    await page.getByLabel('Senha', { exact: true }).fill('errada');
    await page.getByRole('button', { name: 'Entrar', exact: true }).click();
    await expect(page).toHaveURL(/ENT-01-login\/.*erro=credenciais/, { timeout: 20_000 });
    await expect(page.getByText('Confira seu CPF, e-mail ou senha e tente novamente.').first()).toBeVisible();
    await expect(page.getByLabel('Número do seu CPF ou E-Mail')).toHaveValue(/529\.982\.247-25/);
  });
});

test.describe('Recuperação de senha (REC-01 a REC-07) @mobile', () => {
  test('pelo celular, do pedido até voltar ao login @mobile', async ({ page }) => {
    // REC-01: celular e data de nascimento
    await page.goto(tela('REC-01-recuperar-senha', 'celular-vazio'));
    await digitar(page.getByLabel('Número do celular'), CELULAR);
    await digitar(page.getByLabel('Data de nascimento'), NASCIMENTO);
    await page.getByRole('button', { name: 'Continuar' }).click();

    // REC-02: código por SMS, com o celular informado mascarado
    await expect(page).toHaveURL(/REC-02-codigo-sms\/telas\/vazio/);
    await expect(page.getByText(/\(11\) 9\S*4321/)).toBeVisible();
    await digitar(page.getByRole('textbox', { name: 'Código de verificação' }), CODIGO_OK);

    // REC-06: nova senha com os 4 requisitos
    await expect(page).toHaveURL(/REC-06-nova-senha\/telas\/vazia/);
    await page.getByLabel('Nova senha', { exact: true }).fill('Senha@123');
    await page.getByLabel('Confirmar nova senha').fill('Senha@123');
    await page.getByRole('button', { name: 'Salvar senha' }).click();

    // REC-07: confirmação e volta ao login
    await expect(page).toHaveURL(/REC-07-senha-alterada/);
    await expect(page.getByText('Senha alterada com sucesso!')).toBeVisible();
    await page.getByRole('button', { name: 'Ir para o login' }).click();
    await expect(page).toHaveURL(/ENT-01-login\/telas\/padrao/);
  });

  test('REC-01 enviado vazio pede todos os campos e não avança @mobile', async ({ page }) => {
    await page.goto(tela('REC-01-recuperar-senha', 'celular-vazio'));
    await page.getByRole('button', { name: 'Continuar' }).click();
    await expect(page.getByText('Você precisa preencher todos os campos.').first()).toBeVisible();
    await expect(page).toHaveURL(/REC-01-recuperar-senha/);
  });

  test('pela aba E-mail o código vai para REC-04 @mobile', async ({ page }) => {
    await page.goto(tela('REC-01-recuperar-senha', 'celular-vazio'));
    await page.getByRole('tab', { name: 'E-mail' }).or(page.getByRole('button', { name: 'E-mail' })).first().click();
    await digitar(page.getByLabel('E-mail', { exact: true }), 'pessoa@exemplo.com');
    await digitar(page.getByLabel('Data de nascimento'), NASCIMENTO);
    await page.getByRole('button', { name: 'Continuar' }).click();
    await expect(page).toHaveURL(/REC-04-codigo-email/);
  });

  test('código errado três vezes bloqueia as tentativas @mobile', async ({ page }) => {
    await page.goto(tela('REC-02-codigo-sms', 'vazio'));
    const campo = page.getByRole('textbox', { name: 'Código de verificação' });
    await digitar(campo, '111111');
    await expect(page.getByText('Código incorreto')).toBeVisible();
    await apagar(campo);
    await campo.pressSequentially('222222');
    await expect(page.getByText('Código incorreto')).toBeVisible();
    await apagar(campo);
    await campo.pressSequentially('333333');
    await expect(page.getByText('Excesso de tentativas.')).toBeVisible();
    await expect(page).toHaveURL(/REC-02-codigo-sms/);
  });

  test('código expirado pede um novo código @mobile', async ({ page }) => {
    await page.goto(tela('REC-02-codigo-sms', 'vazio'));
    await digitar(page.getByRole('textbox', { name: 'Código de verificação' }), '000000');
    await expect(page.getByText('O código expirou.')).toBeVisible();
  });

  test('senha fraca e senhas diferentes mostram o erro e não salvam @mobile', async ({ page }) => {
    await page.goto(tela('REC-06-nova-senha', 'vazia'));
    await page.getByLabel('Nova senha', { exact: true }).fill('abc');
    await page.getByLabel('Confirmar nova senha').fill('abc');
    await page.getByRole('button', { name: 'Salvar senha' }).click();
    await expect(page.getByText('A senha precisa cumprir todos os requisitos abaixo.')).toBeVisible();

    await page.getByLabel('Nova senha', { exact: true }).fill('Senha@123');
    await page.getByLabel('Confirmar nova senha').fill('Senha@999');
    await page.getByRole('button', { name: 'Salvar senha' }).click();
    await expect(page.getByText('As senhas não são iguais. Digite a mesma senha nos dois campos.')).toBeVisible();
    await expect(page).toHaveURL(/REC-06-nova-senha/);
  });
});

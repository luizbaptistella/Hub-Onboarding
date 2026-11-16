# FAM-G2-1 · Captura facial do familiar

> Handoff Palmeiras · Onboarding. Fonte de verdade de componentes e tokens: artefato **Palmeiras · Onboarding** (Design System). Em caso de conflito: DS > este spec.

## Índice da tela

| Campo | Valor |
|---|---|
| Código | `FAM-G2-1` |
| Raia | Familiares · Vínculo e cadastro do familiar |
| Figma | node 1774:46320 |
| Status | Desenhada (reutiliza BIO-01) |
| Marcação | [screen.html](../BIO-01-tutorial-da-captura/screen.html) (reutilizada de BIO-01) |
| Entradas / saídas | 1 / 0 |

## 1. Objetivo

Captura facial do familiar menor ou sem conta, no mesmo fluxo da biometria do titular.

## 2. Componentes e comportamento

Esta tela reutiliza [BIO-01 · Tutorial da captura](../BIO-01-tutorial-da-captura/spec.md) **sem mudanças**: a marcação, os componentes (lista em [components.json](components.json)) e o comportamento são os da original. Quando o comportamento da biometria mudar em BIO-01, esta tela muda junto.

## 3. Entradas (de onde se chega)

| Tela | Gatilho | Condição | Tipo |
|---|---|---|---|
| [FAM-G2-5 · FAM-G2 · Confirmação do verso](../FAM-G2-confirmacao-do-verso/spec.md) | Salvar e continuar | Documento antes da facial; reutiliza BIO-01 sem mudanças | Caminho principal |

## 4. Saídas (para onde se vai)

_Nenhuma._

## 5. Lacunas e perguntas

- **Destino após a captura não definido.** O flow não tem saída a partir de FAM-G2-1. Falta dizer para onde o familiar segue depois da captura facial (confirmação, envio do convite ou outra tela).

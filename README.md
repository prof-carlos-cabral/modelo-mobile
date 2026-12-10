# Ambiente de Desenvolvimento — Programação Mobile (React Native e Expo)

Repositório modelo com **Node.js 26 LTS**, **TypeScript**, **React Native**, **Expo Web** e **Biome** pré-configurados.

## 1. Como criar sua cópia

1. Clique em **Use this template > Create a new repository**.
2. Escolha um nome para o repositório.
3. Em **Configuration**, selecione **Choose hash algorithm: SHA-256** e clique em **Create repository**.

## 2. Como abrir no GitHub Codespaces

1. Clique no botão verde **Code > Codespaces > Create codespace on master** (mantenha a máquina padrão de **2 cores**).
2. Aguarde a inicialização do contêiner.

## 3. Aplicar o perfil do editor

1. Pressione `F1` e execute **Perfis: Importar Perfil...** (`Profiles: Import Profile...`).
2. Selecione `mobile-aula.code-profile` na raiz do projeto e confirme em **Importar > Criar**.

## 4. Execução

* **Testar no navegador (recomendado no Codespaces):**

      npm run web

  Abra a porta **8081** na aba **Portas** (*Ports*) para visualizar o aplicativo.

* **Testar no celular físico (aplicativo Expo Go):**

      npx expo start --tunnel

## 5. Como economizar horas e desligar a máquina

* **Reduzir o desligamento automático para 5 minutos (faça uma única vez na sua conta):** Acesse [github.com/settings/codespaces](https://github.com/settings/codespaces), altere **Default idle timeout** para **`5`** minutos e clique em **Save**.
* **Desligar imediatamente ao terminar a aula:** Clique em **`>< Codespaces`** no canto inferior esquerdo e selecione **Stop Current Codespace**.

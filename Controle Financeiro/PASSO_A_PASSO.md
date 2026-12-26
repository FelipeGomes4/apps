# Painel Financeiro: como publicar e sincronizar

O **GitHub Pages** hospeda o app. O **Firebase** guarda e sincroniza os dados. Só o GitHub não sincroniza seus lançamentos.

## Antes de tudo
No app antigo, use **Exportar Dados** e guarde o arquivo. O endereço novo começa vazio.

## 1. Criar o Firebase
1. Acesse https://console.firebase.google.com e crie um projeto (ex.: `meu-painel`).
2. **Authentication** → Começar → ative **E-mail/senha** e **Google**.
3. **Firestore Database** → Criar banco de dados → modo de produção → região `southamerica-east1`.
4. Em **Firestore → Regras**, cole o conteúdo de `firestore.rules` e clique em **Publicar**.
5. **Configurações do projeto** → Seus apps → ícone **Web `</>`** → registre o app e copie o `firebaseConfig`.

## 2. Colar a configuração
Abra `index.html` num editor de texto, procure `COLE_AQUI` e substitua os seis valores pelos do seu projeto. Salve.

## 3. Publicar no GitHub
1. Em https://github.com, clique em **New repository**, nome `painel-financeiro`, **Public**.
2. **Add file → Upload files**: envie o conteúdo da pasta (não a pasta em si). Clique em **Commit changes**.
3. **Settings → Pages** → Source: **Deploy from a branch** → branch `main`, pasta `/ (root)` → **Save**.
4. Aguarde alguns minutos. O endereço será `https://SEU_USUARIO.github.io/painel-financeiro/`.

## 4. Liberar o domínio
No Firebase: **Authentication → Settings → Domínios autorizados → Adicionar** `SEU_USUARIO.github.io`.

## 5. Primeiro acesso
1. Abra o endereço, entre com sua conta e use **Importar Dados** com o arquivo exportado.
2. Confira se aparece "Salvo agora".
3. Nos outros aparelhos, abra o mesmo endereço e entre com **a mesma conta**.

## Instalar como app
- **iPhone (Safari):** Compartilhar → Adicionar à Tela de Início.
- **Android (Chrome):** menu ⋮ → Instalar app.
- **Computador (Chrome/Edge):** ícone de instalar na barra de endereço.

## Segurança
- O repositório público mostra o código, não os seus lançamentos. A `apiKey` web do Firebase pode ficar no código; quem protege os dados são as **regras** do passo 1.4.
- Nunca envie ao GitHub o arquivo exportado com seus dados.
- Depois de criar sua conta, você pode desativar novos cadastros em Authentication → Settings → Ações do usuário.

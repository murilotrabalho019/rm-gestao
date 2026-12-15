# RM Gestão 0.7 — beta com sincronização segura

## O que esta versão prepara
- Mantém as telas e funções existentes da base 0.6/0.7.
- PWA instalável (manifest, service worker e ícones).
- Login e cadastro com Firebase Authentication.
- Dados separados por UID no Firestore.
- **Fotos dos aparelhos ficam somente no dispositivo** e não são enviadas ao Firestore.
- As fotos locais são preservadas ao entrar na conta e incluídas no backup/restauração.
- Backup e restauração locais continuam disponíveis.

## Configuração Firebase
1. No projeto Firebase `rm-gestao-b1db0`, abra Configurações do projeto > Seus apps > aplicativo Web `RM Gestão`.
2. Copie a configuração do SDK para `firebase-config.js` (apiKey, authDomain, projectId, messagingSenderId e appId).
3. Authentication: habilite E-mail/senha.
4. Firestore: mantenha o banco criado em `southamerica-east1`.
5. Publique `firestore.rules` nas regras do Firestore.
6. **Não é necessário ativar Firebase Storage** nesta versão: fotos ficam no aparelho.
7. Publique pelo Firebase Hosting depois de testar login, isolamento de contas e backup.

## Regras de preservação
- Não substitua a versão 0.6 original.
- Não apague dados locais nem backups existentes.
- A conta nova começa vazia; a migração dos dados reais da RM FrioMaq deve ser feita somente depois de exportar e validar um backup.
- Ao sincronizar, o Firestore recebe cadastros, equipamentos, serviços, orçamentos e configurações, mas não recebe as fotos locais.

# Meu Controle Glicêmico — Protótipo 0.1

Este pacote contém uma primeira versão web instalável (PWA) para testar a navegação e os fluxos de registro.

## O que já funciona
- Painel com contagem de medições, média aritmética e soma de carboidratos.
- Registro de glicemia com contexto, data/hora e observações.
- Diário alimentar com estimativa de carboidratos a partir de uma lista demonstrativa.
- Cadastro de medicamentos e insulina como texto transcrito da prescrição.
- Exportação CSV.
- Armazenamento local no navegador e estrutura PWA básica.

## Limitações importantes
- **Não inserir dados reais de saúde neste protótipo.** Os dados ficam no `localStorage` do navegador, sem criptografia específica, conta individual, backup ou controle de acesso. Qualquer pessoa com acesso ao mesmo perfil de navegador/dispositivo pode potencialmente ver os dados.
- Não há autenticação nem banco de dados em nuvem.
- Não fornece diagnóstico, interpretação clínica, metas individualizadas, recomendação de alimentos permitidos/proibidos, cálculo de dose de insulina ou ajuste de medicamentos.
- A lista de alimentos é curta e demonstrativa. Os valores devem ser substituídos por uma base nutricional validada e versionada antes de qualquer uso público.
- O protótipo não foi submetido a testes de segurança, acessibilidade, validação clínica ou avaliação regulatória.

## Como testar localmente
1. Extraia o ZIP.
2. Abra um terminal na pasta.
3. Inicie um servidor local, por exemplo:
   - Python: `python -m http.server 8000`
4. Abra `http://localhost:8000` no navegador.

O service worker/PWA requer localhost ou HTTPS. Abrir o arquivo `index.html` diretamente pode não habilitar a instalação/offline.

## Arquitetura proposta para a próxima fase
- Front-end: PWA responsiva, com HTML/CSS/JavaScript ou React + TypeScript.
- Hospedagem do front-end de protótipo: Cloudflare Pages Free.
- Backend de protótipo: Supabase Free (PostgreSQL + Auth + Row Level Security).
- Tabelas futuras: `profiles`, `glucose_readings`, `food_entries`, `medications`, `medication_logs`, `consents`, `audit_events`.
- Cada tabela com `user_id` e políticas RLS para impedir que um usuário consulte registros de outro.
- Segredos administrativos nunca podem ficar no código do navegador.
- Migração para produção somente após avaliação de privacidade/LGPD, segurança, backup, contratos com fornecedores, plano de resposta a incidentes e avaliação regulatória do escopo clínico.

## Publicação de teste
O front-end estático pode ser publicado no Cloudflare Pages. O plano gratuito do Supabase é adequado para experimentos, mas tem limites, pode pausar projetos inativos e não inclui backups automáticos no plano Free. Não use essa combinação para guardar dados reais de pacientes ou lançar publicamente um serviço de saúde sem revisão profissional e técnica.

## Próximas tarefas
1. Revisar fluxos e textos com usuários e profissionais de saúde usando dados fictícios.
2. Definir controlador/operadores, finalidade e hipótese legal para dados sensíveis.
3. Elaborar aviso de privacidade, consentimentos quando aplicáveis e processo de direitos do titular.
4. Implementar backend com autenticação, RLS, logs e testes automatizados.
5. Avaliar se as funções pretendidas se enquadram como Software como Dispositivo Médico (SaMD) perante a ANVISA.

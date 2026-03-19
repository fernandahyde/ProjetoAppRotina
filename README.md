# 🌸 Rotina Real

Aplicativo de organização pessoal que combina planejamento de tarefas com acompanhamento emocional.

## Funcionalidades

- **Dashboard** — Visão geral do dia, check-in emocional, barra de energia e hábitos
- **Check-in emocional** — Registro de humor, energia e foco com anotações livres
- **Tarefas** — Lista filtrável com categorias e modal para adicionar tarefas
- **Conquistas** — Gamificação com XP, streaks, calendário semanal e badges

## Como rodar

```bash
# 1. Instalar dependências
npm install

# 2. Rodar em desenvolvimento
npm start

# 3. Build de produção
npm run build
```

## Estrutura do projeto

```
src/
├── context/
│   └── AppContext.jsx        # Estado global (tarefas, hábitos, check-in, XP)
├── data/
│   └── initialData.js        # Dados iniciais / seed
├── components/
│   ├── PhoneShell.jsx         # Moldura de celular + status bar
│   ├── NavBar.jsx             # Navegação inferior com 4 abas
│   └── UI.jsx                 # Componentes reutilizáveis (TaskCard, HabitCard, etc.)
├── screens/
│   ├── HomeScreen.jsx         # Dashboard principal
│   ├── CheckinScreen.jsx      # Check-in emocional
│   ├── TasksScreen.jsx        # Lista de tarefas + modal de adição
│   └── AchievementsScreen.jsx # Gamificação e conquistas
├── App.jsx                    # Componente raiz + roteamento por tab
├── index.js                   # Entry point
└── index.css                  # Design tokens, fontes, animações
```

## Próximos passos sugeridos

- [ ] Persistência com `localStorage` ou Firebase
- [ ] Tela de relatórios com gráficos (recharts)
- [ ] Onboarding para novos usuários
- [ ] Notificações com Service Worker
- [ ] Modo escuro
- [ ] Autenticação com Firebase Auth
- [ ] Comunidade exclusiva para assinantes

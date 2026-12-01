# 🎄 24 Dias de Magia em Família

Calendário do Advento digital (1–24 dez 2026) em PT-PT. React + TypeScript + Tailwind + Lucide. Tudo fica guardado no `localStorage`; sem contas nem APIs.

## Executar
```bash
npm install
npm run dev      # desenvolvimento
npm run build    # produção (pasta dist)
```

## Publicar no GitHub Pages
1. Cria um repositório no GitHub e faz push desta pasta para o ramo `main`.
2. Em **Settings → Pages**, escolhe **Source: GitHub Actions**.
3. O workflow `.github/workflows/deploy.yml` publica a app em cada push.

## Novidades da v2
- **Vários Natais**: o *Baú dos Natais* guarda cada ano (2026, 2027, 2028…) com missões, fotos e memórias. A cápsula do tempo do dia 22 reaparece no dia 24 do ano seguinte.
- **Dois calendários**: *Clássico* e *Aprender e Criar* (cada missão ensina algo e deixa uma lembrança para guardar). Escolhe-se por ano no Modo Pais.
- **Presente-surpresa** 🎲 sorteia atividades criativas extra; os pais podem criar eventos próprios.
- Música (Jingle Bells sintetizada no navegador), vila e duende ilustrados, galeria final em apresentação automática e imprimível.
- **Cópia de segurança** (exportar/importar JSON) no Modo Pais.

## Modo Pais
PIN inicial: **1234** (altera-o no próprio modo pais). Permite desbloquear dias, marcar como concluídos, editar e adicionar atividades.

## Testar datas
Fora de dezembro de 2026 os dias estão bloqueados; usa o Modo Pais para os desbloquear.

## Nota
Os dados ficam no navegador/dispositivo onde a app é usada. As fotografias são redimensionadas (máx. 800 px) para poupar espaço.

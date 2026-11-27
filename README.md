# 🌤️ Clima

**Interface moderna de previsão do tempo** – Aplicação web que exibe informações climáticas de forma clara, com design minimalista, efeito glassmorphism e layout responsivo.

<div align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5" />
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3" />
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript" />
  <img src="https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white" alt="Vercel" />
</div>

## 🔗 Acessar o site

Hospedado gratuitamente na Vercel:

<div align="center">

**[clima-blue-two.vercel.app](https://clima-blue-two.vercel.app/)**

</div>

## 📸 Captura de tela

<div align="center">
  <img src="imagens/captura-de-tela.webp" alt="Cartão de previsão do tempo exibindo temperatura, vento e umidade" width="100%" />
</div>

## ✨ Funcionalidades

* **Geolocalização automática** – detecta a posição do usuário via API do navegador; usa coordenadas de Limeira/SP como alternativa caso seja negada ou indisponível
* **Dados em tempo real** – consome a [Open-Meteo](https://open-meteo.com/) para obter temperatura, vento, direção e umidade atuais
* **Nome da cidade** – geocodificação reversa via [Nominatim](https://nominatim.openstreetmap.org/) (OpenStreetMap), em português
* **Direção do vento legível** – graus convertidos também em ponto cardeal (ex.: "270° (O)")
* **Ícone dinâmico** – alterna entre sol, nuvem e lua de acordo com o horário e a umidade
* **Relógio ao vivo** – hora exibida no cabeçalho, atualizada a cada segundo
* **Tratamento de falhas** – mensagem visível na interface caso a API não responda
* **Design responsivo** – layout adaptável para diferentes tamanhos de tela

## 🛠️ Tecnologias

- HTML5
- CSS3 (Flexbox, unidades dinâmicas de viewport)
- JavaScript (Geolocation API, Fetch API)

## ▶️ Como executar localmente

O site é estático e não depende de build. Basta abrir o `index.html` no navegador ou servir a pasta raiz do projeto (recomendado, pois os caminhos são absolutos):

```bash
# na raiz do projeto
python -m http.server 8080
# depois acesse http://localhost:8080
```

## ⚠️ Observações

- As APIs usadas (Open-Meteo e Nominatim) são públicas e não exigem chave de acesso — não há segredos no código.
- A permissão de localização do navegador é opcional: sem ela, o site exibe o clima de Limeira/SP.

// Chave de API pública embutida no cliente (projeto educacional).
// Em aplicações reais, prefira um proxy server-side ou restrições de domínio na conta da API.
const API_KEY = "gtYL4JB2Mi5Q5ItJPfzL7DlBXSXN1zNGoSnLwtJI";

const fallbackCoords = {
    lat: -22.5645,
    lon: -47.4010
};

document.addEventListener("DOMContentLoaded", () => {
    initWeather();
    updateTime();
    setInterval(updateTime, 1000);
});

async function fetchCityName(lat, lon) {
    try {
        const response = await fetch(
            `https://api.api-ninjas.com/v1/reversegeocoding?lat=${lat}&lon=${lon}`,
            { headers: { "X-Api-Key": API_KEY } }
        );
        if (!response.ok) return;

        const data = await response.json();
        if (data && data[0]) {
            const city = data[0].name;
            const state = data[0].state ?? "";
            updateLocationName(state ? `${city}, ${state}` : city);
        }
    } catch (error) {
        console.warn("Não foi possível obter o nome da cidade:", error);
    }
}

function initWeather() {
    if (!navigator.geolocation) {
        useFallback();
        return;
    }

    navigator.geolocation.getCurrentPosition(
        position => {
            const { latitude, longitude } = position.coords;
            fetchCityName(latitude, longitude);
            fetchWeather(latitude, longitude);
        },
        () => useFallback(),
        {
            timeout: 5000
        }
    );
}

function useFallback() {
    fetchWeather(fallbackCoords.lat, fallbackCoords.lon);
    updateLocationName("Limeira, SP");
}

async function fetchWeather(lat, lon) {
    try {
        const response = await fetch(
            `https://api.api-ninjas.com/v1/weather?lat=${lat}&lon=${lon}`,
            {
                method: "GET",
                headers: {
                    "X-Api-Key": API_KEY
                }
            }
        );

        if (!response.ok) {
            throw new Error(`Erro HTTP: ${response.status}`);
        }

        updateUI(await response.json());

    } catch (error) {
        console.error("Erro ao buscar clima:", error);
        showError();
    }
}

function showError() {
    const descricao = document.querySelector(".descricao");
    if (descricao) descricao.textContent = "Não foi possível carregar o clima.";

    const icon = document.querySelector(".sol-icon");
    if (icon) icon.alt = "Condição do tempo indisponível";
}

function updateUI(data) {
    if (!data) return;

    document.querySelector(".temperatura").textContent = `${data.temp}°`;
    document.querySelector(".vento").textContent = `${data.wind_speed} km/h`;
    document.querySelector(".direcao").textContent = formatWindDirection(data.wind_degrees);
    document.querySelector(".umidade").textContent = `${data.humidity}%`;
    document.querySelector(".descricao").textContent = getWeatherDescription(data);

    updateWeatherIcon(data);
}

/**
 * Converte a direção do vento em graus para o ponto cardeal correspondente.
 */
function formatWindDirection(degrees) {
    const cardinals = ["N", "NE", "L", "SE", "S", "SO", "O", "NO"];
    const index = Math.round((degrees % 360) / 45) % 8;
    const cardinal = cardinals[index];
    return cardinal ? `${degrees}° (${cardinal})` : `${degrees}°`;
}

function getWeatherDescription(data) {
    const temp = data.temp;
    const humidity = data.humidity;
    const hour = new Date().getHours();

    if (hour >= 18 || hour <= 5) return "Noite";
    if (humidity > 80) return "Muito úmido";
    if (temp >= 35) return "Extremamente quente";
    if (temp >= 28) return "Ensolarado";
    if (temp >= 22) return "Agradável";
    if (temp >= 15) return "Frio leve";
    return "Frio";
}

function updateWeatherIcon(data) {
    const icon = document.querySelector(".sol-icon");

    if (!icon) return;

    const hour = new Date().getHours();

    if (hour >= 18 || hour <= 5) {
        icon.src = "/imagens/lua.svg";
        icon.alt = "Ícone indicando noite";
        return;
    }

    if (data.humidity > 80) {
        icon.src = "/imagens/nublado.svg";
        icon.alt = "Ícone indicando céu nublado";
    } else {
        icon.src = "/imagens/sol.svg";
        icon.alt = "Ícone indicando céu limpo";
    }
}

function updateLocationName(name) {
    const el = document.querySelector(".localizacao span");
    if (el) el.textContent = name;
}

function updateTime() {
    const now = new Date();

    const time = now.toLocaleTimeString("pt-BR", {
        hour: "2-digit",
        minute: "2-digit"
    });

    document.querySelector(".hora").textContent = time;
}

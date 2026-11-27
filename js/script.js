// Fontes de dados sem chave de API:
// clima via Open-Meteo, nome da cidade via Nominatim (OpenStreetMap).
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
            `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=jsonv2&accept-language=pt-BR`
        );
        if (!response.ok) return;

        const data = await response.json();
        const address = data?.address;
        if (!address) return;

        const city = address.city ?? address.town ?? address.village ?? address.municipality;
        const state = address.state ?? "";

        if (city) {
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
            `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}` +
            `&current=temperature_2m,relative_humidity_2m,wind_speed_10m,wind_direction_10m`
        );

        if (!response.ok) {
            throw new Error(`Erro HTTP: ${response.status}`);
        }

        const data = await response.json();
        if (!data.current) {
            throw new Error("Resposta sem dados de clima atual");
        }

        updateUI(data.current);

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

    document.querySelector(".temperatura").textContent = `${Math.round(data.temperature_2m)}°`;
    document.querySelector(".vento").textContent = `${Math.round(data.wind_speed_10m)} km/h`;
    document.querySelector(".direcao").textContent = formatWindDirection(Math.round(data.wind_direction_10m));
    document.querySelector(".umidade").textContent = `${Math.round(data.relative_humidity_2m)}%`;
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
    const temp = data.temperature_2m;
    const humidity = data.relative_humidity_2m;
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

    if (data.relative_humidity_2m > 80) {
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

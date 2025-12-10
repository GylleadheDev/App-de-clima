const btn = document.getElementById('search-button');
const cityInput = document.getElementById('city-input');
const weatherInfo = document.getElementById('weather-info');
const API_KEY = '60d1d0bf75484368a11182638251012';

// O ajuste principal está na função de callback:
btn.addEventListener('click', (event) => { // Adicione 'event' como argumento

    // ESTA LINHA É A CHAVE PARA CORRIGIR O PROBLEMA
    event.preventDefault(); // Impede o envio do formulário e a recarga da página

    // Restante do seu código
    weatherInfo.innerHTML = '<p>Buscando dados...</p>';

    const cityName = cityInput.value;

    if (!cityName) {
        weatherInfo.innerHTML = '<p style="color: red;">Por favor, digite o nome de uma cidade.</p>';
        return;
    }

    const apiUrl = `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${cityName}&aqi=no`;

    fetch(apiUrl)
        .then(response => {
            if (!response.ok) {
                // Se o status for 400 (Bad Request) ou 404 (Not Found), o erro é lançado aqui.
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return response.json();
        })
        .then(data => {
            console.log(data);

            // 1. EXTRAIR O CÓDIGO DA CONDIÇÃO DO CLIMA
            const weatherCode = data.current.condition.code;
            let iconUrl = '';
            // 2. Definir a imagem de fundo com base no código
            switch (weatherCode) {
                case 1000: // Céu limpo/Ensolarado
                    // Sintaxe correta para definir o background (url() deve estar em aspas)
                    iconUrl = "images/clear.png";
                    break;

                case 1003: // Parcialmente nublado
                case 1006: // Nublado
                case 1009: // Encoberto
                    iconUrl = "images/cloud.png";
                    break;

                case 1063: // Possibilidade de chuva
                case 1183: // Chuva leve
                case 1189: // Chuva moderada
                    iconUrl = "images/rain.png";
                    break;
                case 1117: // Neve forte
                case 1210: // Neve leve
                case 1213: // Neve moderada
                    iconUrl = "images/snow.png";
                    break;
                case 1030: // Névoa
                case 1135: // Névoa
                case 1147: // Neblina
                    iconUrl = "images/mist.png";
                    break;
                default:
                    iconUrl = "images/default.png"; // Ícone padrão para condições não especificadas
            }

                    // O código de injeção permanece o mesmo
                    weatherInfo.innerHTML = `
                <h2>${data.location.name}, ${data.location.country}</h2>
                <p>
                   <img id="img-condition" src="${iconUrl}" alt="Ícone da condição">
                   <p class="temp"><strong>${data.current.temp_c}°C</strong></p>
                   <p class="condition-text">${data.current.condition.text}</p>
                </p>
                <div class="umidity-wind"> 
                 <p> <span> Umidade</span> ${data.current.humidity}%</p>
                <p> <span> Vento</span> ${data.current.wind_kph} km/h</p>
                </div>
               
            `;
            
            })
        .catch(error => {
            console.error('Erro ao buscar dados:', error);
            weatherInfo.innerHTML = `
                <p style="color: red;">
                    Falha ao buscar dados do tempo.
                    <br>Verifique o nome da cidade ou a chave da API.
                </p>`;
        });
});
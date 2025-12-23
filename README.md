App de clima

App de clima é um projeto simples e intuitivo que permite consultar rapidamente o clima atual de qualquer cidade apenas pelo nome. A ideia surgiu da necessidade de praticar consumo de APIs em JavaScript e criar uma aplicação web responsiva e visualmente agradável.

🌦️ O que o aplicativo faz

Consulta em tempo real: ao inserir o nome de uma cidade e acionar a pesquisa, o app faz uma requisição à WeatherAPI
 utilizando o endpoint de condições atuais para retornar as informações meteorológicas do local.

Exibição clara de informações: o app apresenta temperatura, descrição da condição climática, umidade e velocidade do vento. O código JavaScript extrai esses dados do JSON retornado pela API e injeta na página, como mostra o trecho de código abaixo:

Construção da URL de consulta com a chave da API e o nome da cidade 
raw.githubusercontent.com
.

Seleção da condição climática e definição do ícone correspondente 
raw.githubusercontent.com
.

Montagem do HTML contendo nome da cidade, país, temperatura, descrição, umidade e vento 
raw.githubusercontent.com
.

Ícones dinâmicos e cores: dependendo do código de condição recebido da API, o aplicativo muda o ícone e adapta cores e plano de fundo – céu claro, nublado, chuva, neve ou neblina – para proporcionar uma experiência mais imersiva.

Validação de entrada: se nenhum texto for digitado, o app retorna uma mensagem de aviso em vermelho solicitando que o usuário informe o nome de uma cidade 
raw.githubusercontent.com
.

Tratamento de erros: mensagens amigáveis são exibidas caso a API não consiga retornar dados (por exemplo, cidade inválida ou chave incorreta), informando ao usuário que houve falha na busca 
raw.githubusercontent.com
.

💻 Demonstração

Você pode experimentar a aplicação diretamente no GitHub Pages:

Acesse o App de clima

Uma vez carregado, digite o nome de qualquer cidade (por exemplo, Recife, Lisboa ou New York) e clique no botão de busca para ver o clima naquele momento.

🛠️ Como instalar e executar localmente

Clone o repositório:

git clone https://github.com/gylleadhedev/App-de-clima.git
cd App-de-clima


Obtenha uma chave da WeatherAPI: registre-se gratuitamente em weatherapi.com
 e gere sua API key.

Defina sua chave no código: abra o arquivo script.js e substitua o valor da constante API_KEY pela sua chave 
raw.githubusercontent.com
.

Abra o arquivo index.html no navegador de sua preferência. Não é necessário nenhum servidor; tudo é executado no front‑end.

Após esses passos, o aplicativo já estará funcionando localmente, consumindo dados em tempo real da API.

⚙️ Tecnologias utilizadas

HTML5: estrutura da página e formulário de busca 
raw.githubusercontent.com
.

CSS3: estilização com design responsivo e cores agradáveis, incluindo formulário com bordas arredondadas e foco em acessibilidade 
raw.githubusercontent.com
.

JavaScript (ES6): lógica de consumo da API, manipulação do DOM e tratamento de erros 
raw.githubusercontent.com
.

WeatherAPI
: fornecedor das informações de clima.

Font Awesome: ícones para marcador de localização e botão de busca 
raw.githubusercontent.com
.

🤝 Como contribuir

Contribuições são muito bem-vindas! Se desejar propor melhorias, correções ou novas funcionalidades:

Faça um fork deste repositório;

Crie uma nova branch para a sua funcionalidade: git checkout -b minha-melhoria;

Commit suas alterações: git commit -m "Descrição da melhoria";

Envie suas alterações para o seu repositório: git push origin minha-melhoria;

Abra um pull request explicando o que foi alterado.

📄 Licença

Este projeto é de código aberto e está disponível para estudo e uso pessoal. Caso deseje utilizá-lo em projetos comerciais, entre em contato com o autor ou adicione uma licença compatível.

🙋‍♂️ Autor

Desenvolvido por GylleadheDev
 como exercício de estudos em JavaScript e consumo de APIs. Sinta‑se à vontade para explorar o código, usar como inspiração e propor melhorias. Se tiver dúvidas ou sugestões, abra um issue ou procure-me nas redes sociais!

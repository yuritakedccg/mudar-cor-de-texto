<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Alterar Cor do Texto</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            margin: 0;
            padding: 0;
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100vh;
            background-color: #f4f4f4;
        }
        .container {
            text-align: center;
        }
        .texto {
            font-size: 24px;
            color: #000; /* Cor inicial do texto */
            margin-bottom: 20px;
        }
        button {
            padding: 10px 20px;
            font-size: 16px;
            cursor: pointer;
            background-color: #007bff;
            color: white;
            border: none;
            border-radius: 5px;
            transition: background-color 0.3s ease;
        }
        button:hover {
            background-color: #0056b3;
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="texto" id="texto">Este é um texto de exemplo.</div>
        <button onclick="mudarCor()">Mudar cor do texto</button>
    </div>

    <script>
        // Lista de combinações de cores com bom contraste
        const combinacoesDeCores = [
            { texto: '#000000', fundo: '#ffffff' },  // Preto no Branco
            { texto: '#ffffff', fundo: '#000000' },  // Branco no Preto
            { texto: '#333333', fundo: '#f4f4f4' },  // Cinza escuro no cinza claro
            { texto: '#ff6347', fundo: '#000080' },  // Tomate no Azul escuro
            { texto: '#ffff00', fundo: '#000000' }   // Amarelo no Preto
        ];

        let corAtual = 0;

        function mudarCor() {
            corAtual = (corAtual + 1) % combinacoesDeCores.length;
            const novaCor = combinacoesDeCores[corAtual];
            document.getElementById('texto').style.color = novaCor.texto;
            document.body.style.backgroundColor = novaCor.fundo;
        }
    </script>
</body>
</html>
var perguntas = [
  "Qual a capital do Brasil?",
  "Quanto é 7 x 8?",
  "Qual função imprime algo na tela em Python?",
  "Qual destes símbolos inicia um comentário em linha no Python?",
  "Qual é o resultado de len([1,2,3])?",
  "Qual método converte texto para maiúsculas em Python?",
  "Qual palavra-chave define uma função em Python?",
  "Em Python, qual palavra representa um valor verdadeiro?"
];

var opcoes = [
  ["São Paulo", "Rio de Janeiro", "Brasília", "Salvador"],
  ["54", "56", "58", "64"],
  ["scan()", "echo()", "print()", "show()"],
  ["//", "#", "/* */", "<!-- -->"],
  ["2", "3", "4", "Erro"],
  ["toUpper()", "upper()", "uppercase()", "caps()"],
  ["func", "def", "function", "fn"],
  ["true", "True", "TRUE", "verdadeiro"]
];

var respostas = ["3", "2", "3", "2", "2", "2", "2", "2"];

function embaralhar(lista) {
  var copia = lista.slice();
  var i = copia.length - 1;
  while (i > 0) {
    var j = Math.floor(Math.random() * (i + 1));
    var temp = copia[i];
    copia[i] = copia[j];
    copia[j] = temp;
    i = i - 1;
  }
  return copia;
}

function App() {
  var useState = React.useState;
  var e = React.createElement;

  var estadoNome = useState("");
  var nome = estadoNome[0];
  var setNome = estadoNome[1];

  var estadoIniciado = useState(false);
  var iniciado = estadoIniciado[0];
  var setIniciado = estadoIniciado[1];

  var estadoOrdem = useState([]);
  var ordem = estadoOrdem[0];
  var setOrdem = estadoOrdem[1];

  var estadoPos = useState(0);
  var pos = estadoPos[0];
  var setPos = estadoPos[1];

  var estadoPontos = useState(0.0);
  var pontos = estadoPontos[0];
  var setPontos = estadoPontos[1];

  var quantidade = 5;

  function iniciar() {
    var base = [];
    var i = 0;
    while (i < perguntas.length) {
      base.push(i);
      i = i + 1;
    }
    var novaOrdem = embaralhar(base);
    setOrdem(novaOrdem);
    setPos(0);
    setPontos(0.0);
    setIniciado(true);
  }

  function escolher(respostaEscolhida) {
    var indicePergunta = ordem[pos];
    var correta = respostas[indicePergunta];
    if (respostaEscolhida === correta) {
      setPontos(pontos + 1.0);
    }
    setPos(pos + 1);
  }

  function reiniciar() {
    setIniciado(false);
    setOrdem([]);
    setPos(0);
    setPontos(0.0);
  }

  var total = 0.0;
  if (iniciado) {
    if (pos < quantidade) total = pos * 1.0;
    else total = quantidade * 1.0;
  }

  if (!iniciado) {
    return e(
      "div",
      { className: "card" },
      e("h1", null, "Quiz Básico (React)"),
      e("p", { className: "muted" }, "Digite seu nome e clique em Iniciar."),
      e(
        "div",
        { className: "row" },
        e("input", {
          value: nome,
          placeholder: "Seu nome",
          onChange: function (ev) {
            setNome(ev.target.value);
          }
        }),
        e(
          "button",
          { onClick: iniciar, disabled: nome.trim() === "" },
          "Iniciar"
        )
      )
    );
  }

  if (pos >= quantidade) {
    var porcentagem = 0.0;
    if (quantidade !== 0) {
      porcentagem = (pontos / (quantidade * 1.0)) * 100.0;
    }
    return e(
      "div",
      { className: "card" },
      e("h1", null, "Fim do Quiz"),
      e("p", null, "Nome: " + nome),
      e("p", null, "Pontuação: " + pontos + " / " + (quantidade * 1.0)),
      e("p", null, "Porcentagem: " + porcentagem + "%"),
      e(
        "div",
        { className: "footer" },
        e("button", { onClick: reiniciar }, "Jogar de novo")
      )
    );
  }

  var indice = ordem[pos];
  var listaOpcoes = opcoes[indice];
  var botoes = [];
  var k = 0;
  while (k < listaOpcoes.length) {
    var texto = listaOpcoes[k];
    var numeroStr = String(k + 1);
    botoes.push(
      e(
        "button",
        {
          key: numeroStr,
          className: "optionBtn",
          onClick: (function (n) {
            return function () {
              escolher(n);
            };
          })(numeroStr)
        },
        numeroStr + ") " + texto
      )
    );
    k = k + 1;
  }

  return e(
    "div",
    { className: "card" },
    e("h1", null, "Pergunta " + String(pos + 1) + " de " + String(quantidade)),
    e("p", { className: "muted" }, "Jogador: " + nome),
    e("p", null, perguntas[indice]),
    e("div", { className: "options" }, botoes),
    e(
      "div",
      { className: "footer" },
      e("span", { className: "badge" }, "Acertos: " + String(pontos)),
      e("span", { className: "badge" }, "Respondidas: " + String(total))
    )
  );
}

var root = ReactDOM.createRoot(document.getElementById("root"));
root.render(React.createElement(App));


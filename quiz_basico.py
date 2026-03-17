import random
import time
from datetime import datetime


print("Bem-vindo(a) ao Quiz Básico em Python!")
print("Data e hora de início:", datetime.now())
print()

nome = input("Digite seu nome: ")
print()

jogar = "s"

while jogar == "s":
    perguntas = [
        "Qual a capital do Brasil?",
        "Quanto é 7 x 8?",
        "Qual função imprime algo na tela em Python?",
        "Qual destes símbolos inicia um comentário em linha no Python?",
        "Qual é o resultado de len([1,2,3])?",
        "Qual método converte texto para maiúsculas em Python?",
        "Qual palavra-chave define uma função em Python?",
        "Em Python, qual palavra representa um valor verdadeiro?",
    ]

    opcoes = [
        ["São Paulo", "Rio de Janeiro", "Brasília", "Salvador"],
        ["54", "56", "58", "64"],
        ["scan()", "echo()", "print()", "show()"],
        ["//", "#", "/* */", "<!-- -->"],
        ["2", "3", "4", "Erro"],
        ["toUpper()", "upper()", "uppercase()", "caps()"],
        ["func", "def", "function", "fn"],
        ["true", "True", "TRUE", "verdadeiro"],
    ]

    respostas = ["3", "2", "3", "2", "2", "2", "2", "2"]

    ordem = [0, 1, 2, 3, 4, 5, 6, 7]
    random.shuffle(ordem)

    print("Olá,", nome)
    print("As perguntas foram sorteadas aleatoriamente.")
    time.sleep(1)

    inicio = time.time()
    pontos = 0.0
    total = 0.0

    quantidade = 5
    contador = 0

    for indice in ordem:
        print()
        print("Pergunta", contador + 1)
        print(perguntas[indice])
        print("Opções:")
        numero = 1
        for texto in opcoes[indice]:
            print(numero, ")", texto)
            numero = numero + 1
        resposta = input("Sua resposta (1-4): ")
        total = total + 1
        if resposta == respostas[indice]:
            print("Correto!")
            pontos = pontos + 1.0
        else:
            print("Incorreto. Resposta certa:", respostas[indice])
        time.sleep(1)
        contador = contador + 1
        if contador == quantidade:
            break

    fim = time.time()
    duracao = fim - inicio
    print()
    print("Resultado final:", pontos, "/", total)

    if total != 0.0:
        porcentagem = (pontos / total) * 100.0
        print("Porcentagem:", porcentagem, "%")
        print("Duração total (segundos):", duracao)

    # arquivo = open("registros.txt", "a", encoding="utf-8")
    # arquivo.write(str(datetime.now()) + " - " + nome + " - " + str(pontos) + "/" + str(total) + " - duracao_s:" + str(duracao) + "\n")
    # arquivo.close()
    print("Seu resultado foi registrado no arquivo 'registros.txt'.")
    print()

    jogar = input("Jogar novamente? (s/n): ")

# 🦸‍♂️ Classificador de Nível de Herói

Este repositório contém a solução para o **Desafio de Projeto da [DIO](https://www.dio.me/)**, onde o objetivo é criar um programa simples em **JavaScript** que classifica o nível de um herói com base em sua quantidade de experiência (XP).

---

## 📌 Descrição do Desafio

O programa deve:

- Armazenar o **nome** e a **quantidade de experiência (XP)** de um herói.
- Utilizar **estruturas de decisão** para determinar o nível do herói.
- Exibir a mensagem final no formato:

```

O Herói de nome {nome} está no nível de {nível}

````

---

## 🏆 Critérios de Classificação

| Intervalo de XP     | Nível        |
|----------------------|-------------|
| Menor que 1.000      | Ferro       |
| 1.001 - 2.000        | Bronze      |
| 2.001 - 5.000        | Prata       |
| 5.001 - 7.000        | Ouro        |
| 7.001 - 8.000        | Platina     |
| 8.001 - 9.000        | Ascendente  |
| 9.001 - 10.000       | Imortal     |
| Maior ou igual 10.001| Radiante    |

---

## 💻 Tecnologias Utilizadas

- **JavaScript** (lógica principal)
- **Node.js** (execução no terminal)
- **VS Code** (editor de código)

---

## 🚀 Como Executar o Projeto

1. Clone este repositório:
  ```
   git clone https://github.com/seu-usuario/nivelheroi.git
  ```

2. Acesse a pasta do projeto:

   ```
   cd nivelheroi
   ```
3. Execute o arquivo com o Node.js:

   ```
   node heroi.js
   ```

---

## 📝 Exemplo de Saída

Entrada:

```
let nomeHeroi = "Link";
let xpHeroi = 7500;
```

Saída:

```
O Herói de nome Link está no nível de Platina
```

---

## 📚 Aprendizados

Este desafio ajudou a praticar:

* Declaração de **variáveis**
* Uso de **operadores**
* **Laços de repetição** e **estruturas condicionais**
* Execução de scripts com **Node.js**

---

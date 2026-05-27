
# Bytebank

* Projeto que simula um banco digital, desenvolvido durante o curso de Typescript na Alura, colocando em prática os conceitos de tipagem, compilação e modularização, a principio o projeto já veio coma interface pronta e durante o curso foram adicinadas as funcionalidades seguindo o arquivo [Requisitos](./Requisitos.txt)

* Como executar:

- Instalar as libs necessárias para o projeto:

```bash
npm install
```
- Compilar em tempo de execução os arquivos .ts:

```bash
npx tsc -w
```
- Curso: TypeScript na prática - implemente um projeto completo com TypeScript e módulos
- Intrutor: Jhonatan Jacinto
- Instituição: Alura

- Imagem do banco digital:
<p align="center">
  <img width="600" alt="Print do projeto" src="https://github.com/user-attachments/assets/0fc325e5-2f14-4745-a53d-d7fe2ccd0a21" />
</p>

### Foram implementados os seguintes recursos:
- Modularização da aplicação
- Tratamento de erros de tipo do Java Script utilizando o TypeScript
- Uso do localStorage do Browser para persistência de dados
- Atualização de saldo após cada transação
- Criação do componente de extrato e resumo de transações
- Uso de Date, entendendo o seu funcionamento e necessidade de ajuste manual para lidar com fusos horários

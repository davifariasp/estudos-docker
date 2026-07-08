## Comando para rodar o container
```
docker build -t app-node --build-arg=PORTA=5000 .
docker run -p 5000:5000 app-node
```
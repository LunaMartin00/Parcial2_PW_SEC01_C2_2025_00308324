var express = require('express');
var app = express();


var PORT = 3130;

app.use(express.json());

var cuentasRoutes = require('./routes/cuentas_routes');

app.use('/', cuentasRoutes);

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
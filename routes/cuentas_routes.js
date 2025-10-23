var { Router } = require('express');
var router = Router();

var {
  cuentasGetHandler,
  getCuentaById,
  getTotalBalance
} = require('../controllers/cuentas_controllers');


router.get('/cuentas', cuentasGetHandler);

router.get('/cuenta/:id', getCuentaById);

router.get('/cuentasBalance', getTotalBalance);

module.exports = router;
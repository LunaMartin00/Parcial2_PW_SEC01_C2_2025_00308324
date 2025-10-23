var cuentas = require('../Personal_information/cuentas_db');

var cuentasGetHandler = (req, res) => {
  var queryParams = req.query;

  if (Object.keys(queryParams).length > 0) {
    var { id, client, gender } = queryParams;
    var results = [];

    if (id) {
      for (var i = 0; i < cuentas.length; i++) {
        if (cuentas[i]._id == id) { // Usamos ==
          results.push(cuentas[i]);
          break; 
        }
      }
    } else if (client) {
      for (var i = 0; i < cuentas.length; i++) {
        if (cuentas[i].client.toLowerCase() == client.toLowerCase()) {
          results.push(cuentas[i]);
          break; 
        }
      }
    } else if (gender) {
      for (var i = 0; i < cuentas.length; i++) {
        if (cuentas[i].gender.toLowerCase() == gender.toLowerCase()) {
          results.push(cuentas[i]);
        }
      }
    }

    if (results.length === 0) {
      return res.status(404).json({ finded: false });
    }
    if (results.length === 1) {
      return res.status(200).json({ finded: true, account: results[0] });
    }
    return res.status(200).json({ finded: true, data: results });

  } else {
    return res.status(200).json({
      count: cuentas.length,
      data: cuentas
    });
  }
};

var getCuentaById = (req, res) => {
  var id = req.params.id;
  var foundAccount = null;

  for (var i = 0; i < cuentas.length; i++) {
    if (cuentas[i]._id == id) { 
      foundAccount = cuentas[i];
      break;
    }
  }

  if (foundAccount) {
    res.status(200).json({
      finded: true,
      account: foundAccount
    });
  } else {
    res.status(404).json({
      finded: false,
      account: null
    });
  }
};

var getTotalBalance = (req, res) => {
  var totalBalance = 0;
  var activeCuentasCount = 0;

  for (var i = 0; i < cuentas.length; i++) {
    
    if (cuentas[i].isActive == true) { 
      activeCuentasCount++;

      var balanceString = cuentas[i].balance;
      var cleanedString = balanceString.replace('$', '').replace(',', ''); 
      var balanceValue = parseFloat(cleanedString);

      totalBalance = totalBalance + balanceValue;
    }
  }

  if (activeCuentasCount > 0) {
    res.status(200).json({
      status: true,
      accountBalance: totalBalance
    });
  } else {
    res.status(200).json({
      status: false,
      accountBalance: 0
    });
  }
};


module.exports = {
  cuentasGetHandler,
  getCuentaById,
  getTotalBalance
};
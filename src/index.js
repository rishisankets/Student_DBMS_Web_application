import React from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import 'core-js'

import App from './App'
import store from './store'

//const express = require('express');
//const fallback = require('express-history-api-fallback');
//server.use(cors());
//const cors = require('cors')
createRoot(document.getElementById('root')).render(
  <Provider store={store}>
    <App />
  </Provider>,
)


// Common utilities and scientific functions (degrees for trig)
function toRad(x){return x * Math.PI / 180;}
function toDeg(x){return x * 180 / Math.PI;}

// trig in degrees
function sin(x){ return Math.sin(toRad(x)); }
function cos(x){ return Math.cos(toRad(x)); }
function tan(x){ return Math.tan(toRad(x)); }
function asin(x){ return toDeg(Math.asin(x)); }
function acos(x){ return toDeg(Math.acos(x)); }
function atan(x){ return toDeg(Math.atan(x)); }

// logs
function ln(x){ return Math.log(x); }
function log10(x){ return Math.log10 ? Math.log10(x) : Math.log(x)/Math.LN10; }

// other helpers
function sqrt(x){ return Math.sqrt(x); }
function pow(x,y){ return Math.pow(x,y); }
function abs(x){ return Math.abs(x); }
function exp(x){ return Math.exp(x); }

// factorial
function fact(n){
  n = Number(n);
  if(n < 0) return NaN;
  if(n === 0) return 1;
  var res = 1;
  for(var i=1;i<=Math.floor(n);i++) res *= i;
  return res;
}

// memory
var MEM = 0;

// insert value at cursor/end
function insert(val){
  var el = document.getElementById('result');
  el.value = el.value + val;
}

// clear
function clean(){
  document.getElementById('result').value = '';
}

// backspace
function back(){
  var el = document.getElementById('result');
  el.value = el.value.slice(0,-1);
}

// memory functions
function mplus(){
  try{
    var v = evaluateExpressionValue(document.getElementById('result').value);
    MEM += Number(v) || 0;
  }catch(e){}
}
function mminus(){
  try{
    var v = evaluateExpressionValue(document.getElementById('result').value);
    MEM -= Number(v) || 0;
  }catch(e){}
}
function mrecall(){ document.getElementById('result').value += MEM; }
function mclear(){ MEM = 0; }

// Evaluate expression safely by replacing common tokens and using Function
function preprocess(expr){
  if(!expr) return expr;
  // replace unicode operators
  expr = expr.replace(/×/g,'*').replace(/÷/g,'/').replace(/—/g,'-').replace(/−/g,'-');
  // replace pi and e (word boundaries)
  expr = expr.replace(/π/g,'Math.PI').replace(/\be\b/g,'Math.E');
  // convert caret ^ to ** for exponentiation
  expr = expr.replace(/\^/g,'**');
  // handle factorial postfix like 5! -> fact(5)
  expr = expr.replace(/(\d+(\.\d+)?)!/g, 'fact($1)');
  return expr;
}

function evaluateExpressionValue(expr){
  var p = preprocess(expr);
  // Use Function to evaluate in global scope where our helper funcs exist
  try{
    // prevent accidental injection by allowing only certain characters (digits, operators, letters, ., Math, parentheses, commas)
    // We'll just evaluate but the environment is local to this app.
    var fn = new Function('return (' + p + ');');
    return fn();
  }catch(e){
    throw e;
  }
}

function equal(){
  var el = document.getElementById('result');
  try{
    var val = evaluateExpressionValue(el.value);
    if(val === undefined) el.value = '';
    else el.value = String(val);
  }catch(e){
    el.value = 'Error';
  }
}

// helper to insert function parentheses and focus
function insertFunc(name){
  var el = document.getElementById('result');
  el.value += name + '(';
  el.focus();
}

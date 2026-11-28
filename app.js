// The browser stores inventory and transactions together to keep stock consistent.
const KEY = 'lab-borrowing-v1';
const initialEquipment = [
  { id: 'EQ001', name: 'Keyboard', available: 10 },
  { id: 'EQ002', name: 'Mouse', available: 15 },
  { id: 'EQ003', name: 'HDMI Cable', available: 5 },
  { id: 'EQ004', name: 'Projector', available: 3 },
  { id: 'EQ005', name: 'Headset', available: 8 }
];
function freshState() { return { equipment: initialEquipment.map(e => ({...e})), transactions: [] }; }
function borrowEquipment(state, name, studentId, equipmentId, quantity) {
  name = name.trim(); studentId = studentId.trim();
  if (!name || !studentId) throw new Error('Student name and student ID are required.');
  if (!Number.isSafeInteger(quantity) || quantity <= 0) throw new Error('Enter a positive whole quantity.');
  const equipment = state.equipment.find(e => e.id === equipmentId);
  if (!equipment) throw new Error('Select valid equipment.');
  if (quantity > equipment.available) throw new Error('Insufficient stock. Only ' + equipment.available + ' available.');
  const transaction = { id: 'TR' + String(state.transactions.length + 1).padStart(3,'0'), borrower: { name, studentId }, equipmentId, quantity, borrowedAt: new Date().toISOString(), returnedAt: null, status: 'Borrowed' };
  equipment.available -= quantity;
  state.transactions.push(transaction);
  return transaction;
}
function returnEquipment(state, id) {
  const transaction = state.transactions.find(t => t.id === id);
  if (!transaction) throw new Error('Transaction not found.');
  if (transaction.status !== 'Borrowed') throw new Error('This transaction has already been returned.');
  const equipment = state.equipment.find(e => e.id === transaction.equipmentId);
  if (!equipment) throw new Error('Equipment not found.');
  equipment.available += transaction.quantity;
  transaction.status = 'Returned'; transaction.returnedAt = new Date().toISOString();
}
if (typeof module !== 'undefined') module.exports = { freshState, borrowEquipment, returnEquipment };
if (typeof document !== 'undefined') {
  const $ = id => document.getElementById(id);
  let state = JSON.parse(localStorage.getItem(KEY) || 'null') || freshState();
  function save(next) { localStorage.setItem(KEY, JSON.stringify(next)); state = next; }
  function notify(message, error=false) { $('notice').textContent=message; $('notice').className=error?'error':''; $('notice').hidden=false; }
  function show(page) {
    for (const id of ['inventory','borrow','records']) $(id).hidden = id !== page;
    document.querySelectorAll('[data-page]').forEach(b=>{ b.classList.toggle('active',b.dataset.page===page); b.setAttribute('aria-current',b.dataset.page===page?'page':'false'); });
    $('notice').hidden=true; render();
  }
  function cell(row, value) { const td=row.insertCell(); td.textContent=value; return td; }
  function render() {
    $('equipmentRows').replaceChildren();
    state.equipment.forEach(e=>{const r=$('equipmentRows').insertRow(); cell(r,e.id);cell(r,e.name);cell(r,e.available);});
    const previous=$('equipmentId').value; $('equipmentId').replaceChildren();
    state.equipment.forEach(e=>{const o=document.createElement('option');o.value=e.id;o.textContent=e.name;$('equipmentId').append(o);});
    if(state.equipment.some(e=>e.id===previous)) $('equipmentId').value=previous;
    updateStock();
    $('transactionRows').replaceChildren();
    const rows=state.transactions.filter(t=>$('filter').value==='All'||t.status===$('filter').value).slice().reverse();
    if(!rows.length){const td=cell($('transactionRows').insertRow(),'No transactions found.');td.colSpan=7;}
    rows.forEach(t=>{const r=$('transactionRows').insertRow();cell(r,t.id);const person=cell(r,t.borrower.name);const small=document.createElement('small');small.textContent=t.borrower.studentId;person.append(small);cell(r,state.equipment.find(e=>e.id===t.equipmentId).name);cell(r,t.quantity);cell(r,new Date(t.borrowedAt).toLocaleDateString('en-GB'));cell(r,t.status).className='status '+t.status.toLowerCase();const action=cell(r,'');const b=document.createElement('button');b.textContent=t.status==='Returned'?'Returned':'Return';b.disabled=t.status==='Returned';b.addEventListener('click',()=>{try{const next=structuredClone(state);returnEquipment(next,t.id);save(next);render();notify('Equipment returned successfully.');}catch(e){notify(e.message,true);}});action.append(b);});
  }
  function updateStock(){const e=state.equipment.find(e=>e.id===$('equipmentId').value);$('stock').textContent=e?'Available: '+e.available:'';}
  document.querySelectorAll('[data-page],[data-go]').forEach(b=>b.addEventListener('click',()=>show(b.dataset.page||b.dataset.go)));
  $('equipmentId').addEventListener('change',updateStock);$('filter').addEventListener('change',render);
  $('borrowForm').addEventListener('submit',event=>{event.preventDefault();try{const next=structuredClone(state);borrowEquipment(next,$('studentName').value,$('studentId').value,$('equipmentId').value,Number($('quantity').value));save(next);event.target.reset();$('filter').value='All';show('records');notify('Borrowing recorded successfully.');}catch(e){notify(e.message,true);}});
  show('inventory');
}

const fmt = n => '¥' + Math.round(n).toLocaleString('ja-JP');

function update() {
  const val = id => parseFloat(document.getElementById(id).value) || 0;
  const bind = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
  const bindText = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v || '—'; };

  bindText('p-companyName',  document.getElementById('companyName').value);
  bindText('p-employeeName', document.getElementById('employeeName').value);

  const payMonthRaw = document.getElementById('payMonth').value;
  bindText('p-payMonth', payMonthRaw ? payMonthRaw.replace('-', '年') + '月 給与明細' : '');

  const baseSalary     = val('baseSalary');
  const overtime       = val('overtime');
  const commute        = val('commute');
  const otherAllowance = val('otherAllowance');
  const grossTotal     = baseSalary + overtime + commute + otherAllowance;

  bind('p-baseSalary',     fmt(baseSalary));
  bind('p-overtime',       fmt(overtime));
  bind('p-commute',        fmt(commute));
  bind('p-otherAllowance', fmt(otherAllowance));
  bind('p-grossTotal',     fmt(grossTotal));

  const healthIns      = val('healthIns');
  const pension        = val('pension');
  const employmentIns  = val('employmentIns');
  const incomeTax      = val('incomeTax');
  const residentTax    = val('residentTax');
  const otherDeduction = val('otherDeduction');
  const deductTotal    = healthIns + pension + employmentIns + incomeTax + residentTax + otherDeduction;

  bind('p-healthIns',      fmt(healthIns));
  bind('p-pension',        fmt(pension));
  bind('p-employmentIns',  fmt(employmentIns));
  bind('p-incomeTax',      fmt(incomeTax));
  bind('p-residentTax',    fmt(residentTax));
  bind('p-otherDeduction', fmt(otherDeduction));
  bind('p-deductTotal',    fmt(deductTotal));

  bind('p-netTotal', fmt(grossTotal - deductTotal));
}

document.getElementById('printBtn').addEventListener('click', () => window.print());
document.getElementById('proSignupBtn').addEventListener('click', () => {
  const email = document.getElementById('proEmail').value;
  const msg = document.getElementById('signupMessage');
  if (!email || !email.includes('@')) { msg.textContent = '正しいメールアドレスを入力してください。'; msg.style.color = '#fc8181'; return; }
  msg.textContent = 'ありがとうございます！案内をお送りします。'; msg.style.color = '#48bb78';
});

['companyName','employeeName','payMonth','baseSalary','overtime','commute','otherAllowance',
 'healthIns','pension','employmentIns','incomeTax','residentTax','otherDeduction']
  .forEach(id => document.getElementById(id).addEventListener('input', update));

document.getElementById('payMonth').value = new Date().toISOString().slice(0,7);
update();

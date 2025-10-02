// Variables (using var as you requested)
var form = document.getElementById('profileForm');
var formSection = document.getElementById('formSection');
var cardsSection = document.getElementById('cardsSection');

var imageInput = document.getElementById('imageInput');
var previewAvatar = document.getElementById('previewAvatar');
var frontAvatar = document.getElementById('frontAvatar');

var cName = document.getElementById('cName');
var cRole = document.getElementById('cRole');
var cDob = document.getElementById('cDob');
var cEmail = document.getElementById('cEmail');
var cPhone = document.getElementById('cPhone');
var cBio = document.getElementById('cBio');

var issueDateEl = document.getElementById('issueDate');
var expiryDateEl = document.getElementById('expiryDate');
var qrCanvas = document.getElementById('qrCanvas');

var editBtn = document.getElementById('editBtn');
var downloadBtn = document.getElementById('downloadBtn');
var resetBtn = document.getElementById('resetBtn');

var uploadedDataUrl = null;

// initials function
function getInitials(name){
  if(!name) return 'TC';
  var parts = name.trim().split(/\s+/);
  if(parts.length === 1) return parts[0].slice(0,2).toUpperCase();
  return (parts[0][0] + parts[parts.length-1][0]).toUpperCase();
}

// avatar upload
imageInput.addEventListener('change', function(e){
  var file = e.target.files && e.target.files[0];
  if(!file){ uploadedDataUrl = null; previewAvatar.textContent = 'TC'; frontAvatar.textContent = 'TC'; return; }
  var reader = new FileReader();
  reader.onload = function(ev){
    uploadedDataUrl = ev.target.result;
    previewAvatar.style.backgroundImage = `url(${uploadedDataUrl})`;
    previewAvatar.style.backgroundSize = 'cover';
    previewAvatar.textContent = '';
    frontAvatar.style.backgroundImage = `url(${uploadedDataUrl})`;
    frontAvatar.style.backgroundSize = 'cover';
    frontAvatar.textContent = '';
  };
  reader.readAsDataURL(file);
});

// form submit
form.addEventListener('submit', function(ev){
  ev.preventDefault();

  var name = document.getElementById('fullName').value || 'Full Name';
  var role = document.getElementById('role').value || '—';
  var dobRaw = document.getElementById('dob').value;
  var phone = document.getElementById('phone').value || '—';
  var email = document.getElementById('email').value || '—';
  var bio = document.getElementById('bio').value || '';

  cName.textContent = name;
  cRole.textContent = role;
  cPhone.textContent = phone;
  cEmail.textContent = email;
  cBio.textContent = bio || '—';

  if(dobRaw){
    var d = new Date(dobRaw);
    var dobStr = d.toLocaleDateString();
    var ageDifMs = Date.now() - d.getTime();
    var ageDate = new Date(ageDifMs);
    var age = Math.abs(ageDate.getUTCFullYear() - 1970);
    cDob.textContent = dobStr + " • " + age + " years old";
  } else {
    cDob.textContent = 'DOB not provided';
  }

  if(!uploadedDataUrl){
    var initials = getInitials(name);
    frontAvatar.style.backgroundImage = '';
    frontAvatar.textContent = initials;
    previewAvatar.style.backgroundImage = '';
    previewAvatar.textContent = initials;
  }

  var issue = new Date();
  var expiry = new Date(issue.getFullYear() + 1, issue.getMonth(), issue.getDate());
  issueDateEl.textContent = issue.toLocaleDateString();
  expiryDateEl.textContent = expiry.toLocaleDateString();

  drawSimpleQR(qrCanvas, name + "|" + email + "|" + phone);

  // Hide form, show cards
  formSection.classList.add('hidden');
  cardsSection.classList.remove('hidden');
});

// edit
editBtn.addEventListener('click', function(){
  cardsSection.classList.add('hidden');
  formSection.classList.remove('hidden');
  window.scrollTo({top:0, behavior:'smooth'});
});

// reset
resetBtn.addEventListener('click', function(){
  form.reset();
  uploadedDataUrl = null;
  previewAvatar.style.backgroundImage = '';
  previewAvatar.textContent = 'TC';
  frontAvatar.style.backgroundImage = '';
  frontAvatar.textContent = 'TC';
});

// dummy QR
function drawSimpleQR(canvas, text){
  var ctx = canvas.getContext('2d');
  var w = canvas.width, h = canvas.height;
  ctx.fillStyle = '#fff';
  ctx.fillRect(0,0,w,h);

  var seed = 0;
  for(var i=0;i<text.length;i++) seed = ((seed<<5)-seed) + text.charCodeAt(i);

  function rnd(){ seed = (seed * 9301 + 49297) % 233280; return seed / 233280; }

  ctx.fillStyle = '#000';
  var cell = 6;
  var cols = Math.floor(w/cell), rows = Math.floor(h/cell);
  for(var y=0;y<rows;y++){
    for(var x=0;x<cols;x++){
      if(rnd() > 0.56) ctx.fillRect(x*cell+1, y*cell+1, cell-2, cell-2);
    }
  }
}

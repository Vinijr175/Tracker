function drawMyChart(income, expenses) {
    const canvas = document.getElementById('myCanvas');
    const ctx = canvas.getContext('2d');
    const total = income + expenses;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;

    if (total === 0) {
        ctx.fillStyle = '#eee';
        ctx.beginPath();
        ctx.arc(centerX, centerY, 80, 0, Math.PI * 2);
        ctx.fill();
        return;
    }

    const incomeAngle = (income / total) * (Math.PI * 2);

    
    ctx.fillStyle = '#2ecc71';
    ctx.beginPath();
    ctx.moveTo(centerX, centerY);
    ctx.arc(centerX, centerY, 80, 0, incomeAngle);
    ctx.fill();

    
    ctx.fillStyle = '#e74c3c';
    ctx.beginPath();
    ctx.moveTo(centerX, centerY);
    ctx.arc(centerX, centerY, 80, incomeAngle, Math.PI * 2);
    ctx.fill();
}
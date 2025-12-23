function calculateBMI() {
    let weight = document.getElementById("weight").value;
    let height = document.getElementById("height").value;

    // ตรวจสอบว่ากรอกข้อมูลครบหรือไม่
    if (weight === "" || height === "") {
        alert("กรุณากรอกข้อมูลให้ครบ");
        return;
    }

    // แปลงส่วนสูงจาก cm เป็น m
    height = height / 100;

    // คำนวณค่า BMI
    let bmi = weight / (height * height);
    bmi = bmi.toFixed(2);

    let status = "";
    let statusColor = "";

    // ตรวจสอบสถานะ BMI
    if (bmi < 18.5) {
        status = "ผอม";
        statusColor = "#3498db"; // ฟ้า
    } else if (bmi < 23) {
        status = "ปกติ";
        statusColor = "#2ecc71"; // เขียว
    } else if (bmi < 25) {
        status = "น้ำหนักเกิน";
        statusColor = "#f1c40f"; // เหลือง
    } else if (bmi < 30) {
        status = "อ้วน";
        statusColor = "#e67e22"; // ส้ม
    } else {
        status = "อ้วนมาก";
        statusColor = "#e74c3c"; // แดง
    }

    // แสดงผลลัพธ์
    let resultText = document.getElementById("result");
    let statusText = document.getElementById("status");

    resultText.innerHTML = "ค่า BMI = " + bmi;
    statusText.innerHTML = "สถานะร่างกาย: " + status;
    statusText.style.color = statusColor;
}

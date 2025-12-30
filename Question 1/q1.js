
      
        const colors = ['#3498db', '#e74c3c', '#2ecc71', '#f39c12', '#9b59b6'];
        let colorIndex = 0;
        function changeColor() {
            colorIndex = (colorIndex + 1) % colors.length;
            document.getElementById('box').style.background = colors[colorIndex];
        }

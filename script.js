(function() {
    calculateCosineLaw();
    calculateAsymptote();
    calculatePiApproximation();
})();

function calculateCosineLaw() {
    const form = document.getElementById("cosineLawForm");
    form.addEventListener("submit", event => {
        event.preventDefault();
        const sideA = parseFloat(document.getElementById("SideA").value);
        const sideB = parseFloat(document.getElementById("SideB").value);
        const angleC = parseFloat(document.getElementById("AngleC").value);
        document.getElementById("SideC").value = CosineLaw(sideA, sideB, angleC);
    });

    function CosineLaw(a, b, angleC) {
        const angleCRadians = angleC * (Math.PI / 180);
        return Math.sqrt(a ** 2 + b ** 2 - 2 * a * b * Math.cos(angleCRadians));
    }
}

function calculateAsymptote() {
    const form = document.getElementById('asymptoteForm');
    form.addEventListener('submit', event => {
        event.preventDefault();

        const mValue = parseFloat(document.getElementById('mValueAF').value);
        const nValue = parseFloat(document.getElementById('nValueAF').value);

        let AsymptoteType;

    if (nValue === 1) {
            AsymptoteType = "Quadratic ";
        } else if (nValue === 2) {
            AsymptoteType = "Cubic ";
        } else if (nValue === 3) {
            AsymptoteType = "Quartic ";
        } else if (nValue === 4) {
            AsymptoteType = "Quintic ";
        } else if (nValue === 5) {
            AsymptoteType = "Sextic ";
        } else if (nValue === 6) {
            AsymptoteType = "Septic ";
        } else if (nValue === 7) {
            AsymptoteType = "Octic ";
        } else if (nValue === 8) {
            AsymptoteType = "Nonic ";
        } else if (nValue === 9) {
            AsymptoteType = "Decic ";
        }

        document.getElementById('AsymptoteType').value = AsymptoteType;
    });
}

function calculatePiApproximation() {
    const form = document.getElementById("piApproximationForm");
    form.addEventListener("submit", event => {
        event.preventDefault();
        const n = parseInt(document.getElementById("nValue").value);
        document.getElementById("PiApproxResult").value = PiApproximation(n);
    });

    function PiApproximation(n) {
        let piApproximation = 0;
        for (let k = 0; k <= n; k++) {
            piApproximation += (-1) ** k / (2 * k + 1);
        }
        return piApproximation * 4;
    }
}


function calculatePiApproximation() {
    const form = document.getElementById("piApproximationForm");
    form.addEventListener("submit", event => {
        event.preventDefault();
        const n = parseInt(document.getElementById("nValue").value);
        document.getElementById("PiApproxResult").value = PiApproximation(n);
    });

    function PiApproximation(n) {
        let piApproximation = 0;
        for (let k = 0; k <= n; k++) {
            piApproximation += (-1) ** k / (2 * k + 1);
        }
        return piApproximation * 4;
    }
}

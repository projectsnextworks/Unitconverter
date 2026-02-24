// Global variables to track current converter type and last selected target units for each converter
let currentType = null;
let lastSelectedUnits = {};

/* ================= DATA SETUP STARTS EDITABLE (CONVERTER ADD/REMOVE) ================= */
const converters = {

    length: {
        title: "Length",
        category: "Converter",
        icon: "📏",
        units: {
            m: 1,
            cm: 0.01,
            mm: 0.001,
            km: 1000,
            in: 0.0254,
            ft: 0.3048,
            yd: 0.9144,
            mi: 1609.344,
            um: 0.000001,
            nm: 0.000000001
        }

    },

    weight: {
        title: "Weight",
        category: "Converter",
        icon: "⚖️",
        units: {
            kg: 1,                   // base unit  
            g: 0.001,                // 1 gram = 0.001 kg
            mg: 0.000001,            // 1 milligram = 0.000001 kg
            ton: 1000,               // 1 ton = 1000 kg
            st: 6.35029,             // 1 stone = 6.35029 kg
            cwt: 50.8023,            // 1 hundredweight = 50.8023 kg
            lb: 0.453592,
            oz: 0.0283495
        }

    },


    temp: {
        title: "Temperature",
        category: "Science",
        icon: "🌡️",
        units: {
            C: true, // Celsius is the base unit, so we can use 'true' as a placeholder
            F: true, // Fahrenheit to Celsius factor
            k: true  // Kelvin to Celsius offset
        }
    },

    time: {
        title: "Time",
        category: "Math",
        icon: "⏱",
        units: {
            s: 1,
            ms: 0.001,
            min: 60,
            h: 3600,
            day: 86400,
            week: 604800,
            month: 2629800,   // average
            year: 31557600    // average
        }
    },

    speed: {
        title: "Speed",
        category: "Math",
        icon: "🚀",
        units: {
            mps: 1,           // meter per second
            kmph: 0.2777778,
            mph: 0.44704,
            fps: 0.3048,
            knot: 0.514444
        }
    },

    area: {
        title: "Area",
        category: "Math",
        icon: "📐",
        units: {
            sqm: 1,
            sqcm: 0.0001,
            sqmm: 0.000001,
            sqkm: 1000000,
            sqft: 0.092903,
            sqyd: 0.836127,
            acre: 4046.8564224,
            hectare: 10000
        }
    },

    volume: {
        title: "Volume",
        category: "Math",
        icon: "💧",
        units: {
            l: 1,
            ml: 0.001,
            m3: 1000,
            cm3: 0.001,
            gallon_us: 3.78541,
            gallon_uk: 4.54609,
            pint: 0.473176,
            cup: 0.24
        }
    },

    data: {
        title: "Data",
        category: "Science",
        icon: "💾",
        units: {
            bit: 1,
            byte: 8,
            kb: 8000,
            mb: 8000000,
            gb: 8000000000,
            tb: 8000000000000,
            kib: 8192,
            mib: 8388608,
            gib: 8589934592
        }
    },

    energy: {
        title: "Energy",
        category: "Science",
        icon: "⚡",
        units: {
            j: 1,
            kj: 1000,
            cal: 4.184,
            kcal: 4184,
            wh: 3600,
            kwh: 3600000,
            ev: 1.60218e-19
        }
    },

    pressure: {
        title: "Pressure",
        category: "Science",
        icon: "🔊",
        units: {
            pa: 1,
            kpa: 1000,
            mpa: 1000000,
            bar: 100000,
            atm: 101325,
            psi: 6894.757,
            mmhg: 133.322,
            inhg: 3386.39
        }
    },

    power: {
        title: "Power",
        category: "Science",
        icon: "🔌",
        units: {
            w: 1,
            kw: 1000,
            mw: 1000000,
            hp: 745.7,
            btu_h: 0.293071
        }
    },

    density: {
        title: "Density",
        category: "Science",
        icon: "🧪",
        units: {
            kgm3: 1,
            gcm3: 1000,
            lbft3: 16.0185,
            lbgal: 119.826
        }
    },

    angle: {
        title: "Angle",
        category: "Math",
        icon: "📐",
        units: {
            rad: 1,
            deg: 0.01745329252,
            grad: 0.01570796327,
            arcmin: 0.000290888,
            arcsec: 0.00000484814
        }
    },

    luminance: {
        title: "Luminance",
        category: "Science",
        icon: "💡",
        units: {
            cd_m2: 1,
            nit: 1,
            stilb: 10000,
            lambert: 3183.1
        }
    }



};
/* ================= DATA SETUP ENDS================= */

/*================== RENDER LAYERS & PAGES SETUP STARTS (FUNCTIONS FOR UI SETUP) ================== */

// sidebar category list render karne ka function (dynamic categories ke liye Converter page)
function renderCategoryList(containerId) {

    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = "";

    const categories = [...new Set(
        Object.values(converters).map(c => c.category)
    )];

    categories.forEach(category => {

        // Wrapper
        const wrapper = document.createElement("div");
        wrapper.className = "sidebar-group";

        // Header
        const header = document.createElement("div");
        header.className = "sidebar-category";
        header.innerHTML = `
            <span>${category}</span>
            <span class="arrow">▼</span>
        `;

        // Tool container
        const toolContainer = document.createElement("div");
        toolContainer.className = "sidebar-tools";

        Object.keys(converters).forEach(key => {
            if (converters[key].category === category) {

                const toolBtn = document.createElement("button");
                toolBtn.className = "sidebar-tool";
                toolBtn.textContent = converters[key].title;

                toolBtn.onclick = () => {
                    renderConverter(key);
                    currentType = key;
                    setActiveTool(toolBtn);
                };

                toolContainer.appendChild(toolBtn);
            }
        });

        // Toggle logic
        header.onclick = () => {
            wrapper.classList.toggle("open");
        };

        wrapper.appendChild(header);
        wrapper.appendChild(toolContainer);
        container.appendChild(wrapper);
    });
}


function setActiveTool(activeBtn) {

    document.querySelectorAll(".sidebar-tool")
        .forEach(btn => btn.classList.remove("active"));

    activeBtn.classList.add("active");
}




function filterConvertersByCategory(category) {

    const keys = Object.keys(converters)
        .filter(key => converters[key].category === category);

    if (keys.length > 0) {
        renderConverter(keys[0]);
        currentType = keys[0];
    }

    // highlight
    document.querySelectorAll(".cat")
        .forEach(c => c.classList.remove("active"));

    const match = [...document.querySelectorAll(".cat")]
        .find(c => c.innerText === category);

    if (match) match.classList.add("active");
}


function renderHome() {

    const container = document.getElementById("toolCards");
    if (!container) {
        console.error("toolCards not found in DOM");
        return;
    }

    container.innerHTML = "";

    const categories = [...new Set(
        Object.values(converters).map(c => c.category)
    )];

    categories.forEach(category => {

        const section = document.createElement("div");
        section.className = "home-category-section";

        const title = document.createElement("div");
        title.className = "home-category-title";
        title.innerHTML = `
            <span>${category}</span>
            <span class="arrow">▶</span>
        `;
        section.appendChild(title);

        // ✅ THIS is the correct wrapper
        const toolsWrapper = document.createElement("div");

        if (category === "Converter") {

            const scrollContainer = document.createElement("div");
            scrollContainer.className = "scroll-container";

            const leftBtn = document.createElement("button");
            leftBtn.className = "scroll-btn left";
            leftBtn.innerHTML = "‹";

            const rightBtn = document.createElement("button");
            rightBtn.className = "scroll-btn right";
            rightBtn.innerHTML = "›";

            toolsWrapper.className = "home-scroll";

            leftBtn.onclick = () => {
                toolsWrapper.scrollBy({ left: -300, behavior: "smooth" });
            };

            rightBtn.onclick = () => {
                toolsWrapper.scrollBy({ left: 300, behavior: "smooth" });
            };

            scrollContainer.appendChild(leftBtn);
            scrollContainer.appendChild(toolsWrapper);
            scrollContainer.appendChild(rightBtn);

            section.appendChild(scrollContainer);

        } else {
            toolsWrapper.className = "home-grid";
            section.appendChild(toolsWrapper);
        }


        Object.keys(converters).forEach(key => {

            if (converters[key].category === category) {

                const card = document.createElement("div");
                card.className = "home-tool-card";

                card.innerHTML = `
                    <div class="icon">${converters[key].icon}</div>
                    <div class="title">${converters[key].title}</div>
                    <div class="subtitle">Quick & Accurate</div>
                `;

                card.onclick = () => showConverterPage(key);

                toolsWrapper.appendChild(card); // ✅ append here
            }
        });

        section.appendChild(toolsWrapper); // ✅ append wrapper
        container.appendChild(section);
    });
}





// category page ke liye converter cards generate karne ka function
function openCategory(categoryName) {

    const container = document.getElementById("converterList");
    if (!container) return;

    container.innerHTML = "";

    Object.keys(converters).forEach(key => {

        if (converters[key].category === categoryName) {

            const card = document.createElement("div");
            card.className = "converter-card";
            card.textContent = converters[key].title;

            card.onclick = () => openConverter(key);

            container.appendChild(card);
        }
    });

    showPage("categoryPage");
}


// converter page show karne ka function
function openConverter(type, el) {

    currentType = type;

    // highlight system
    document.querySelectorAll('.cat')
        .forEach(c => c.classList.remove('active'));

    // CAT highlight system (safe)
    if (el) {

        el.classList.add('active');
    }
    renderConverter(type);
}
/*================== RENDER LAYERS & PAGES SETUP ENDS ================== */


/* ================= LOGIC LAYER STARTS (CONVERSION LOGIC, FORMATTING, UTILITY FUNCTIONS) ================== */
// temperature conversion function (special case due to non-linear relationships)
function convertTemperature(value, fromUnit, toUnit) {
    if (fromUnit === toUnit) return value;

    let celsius;

    if (fromUnit === "C") celsius = value;
    else if (fromUnit === "F") celsius = (value - 32) * 5 / 9;
    else if (fromUnit === "k") celsius = value - 273.15;

    if (toUnit === "C") return celsius;
    if (toUnit === "F") return (celsius * 9 / 5) + 32;
    if (toUnit === "k") return celsius + 273.15;
}

// converter panel render karne ka function
function renderConverter(type) {

    const canvas = document.getElementById("converterCanvas");
    if (!canvas) {
        console.error("Converter canvas not found");
        return;
    }


    const units = Object.keys(converters[type].units);
    const title = converters[type].title;
    const icon = converters[type].icon;

    canvas.innerHTML = `
        <div class="converter-panel active">
            <h2>${icon} ${title} Converter</h2>
            <p class="guide-text">
            Enter value Here
            </p>
            <div class="field-group">
                <input type="number" id="${type}Input" placeholder="Enter value">
                <p class="guide-text">Select unit </p>
                <select id="${type}From">
                    ${units.map(u => `<option value="${u}">${u}</option>`).join("")}
                </select>
            </div>
            
            <p class="guide-text">
            Click a Conversion button Here 👇
            </p>

            <div class="targets" id="${type}Targets"></div>
            

            <div class="result-box">
                <div id="${type}Result" class="result"></div>
                <button class="copy-btn" onclick="copyResult('${type}')">📋</button>
                
            </div>
            
        </div>
    `;

    updateTargets(type);

    // 🔹 Dropdown change
    document
        .getElementById(type + "From")
        .addEventListener("change", () => {

            updateTargets(type);

            const fromUnit = document.getElementById(type + "From").value;

            if (lastSelectedUnits[type] === fromUnit) {
                lastSelectedUnits[type] = null;
            }
        });


    // 🔹 Auto convert on typing
    document
        .getElementById(type + "Input")
        .addEventListener("input", () => {

            const inputValue = document.getElementById(type + "Input").value;
            if (!inputValue) return;

            const fromUnit = document.getElementById(type + "From").value;
            const units = Object.keys(converters[type].units);

            // Agar koi target select nahi hua
            if (!lastSelectedUnits[type]) {
                lastSelectedUnits[type] = units.find(u => u !== fromUnit);
            }

            // Agar by mistake same unit ho gaya
            if (lastSelectedUnits[type] === fromUnit) {
                lastSelectedUnits[type] = units.find(u => u !== fromUnit);
            }

            convert(type, lastSelectedUnits[type]);
        });



    // 🔥 2️⃣ Input typing par auto convert
    document
        .getElementById(type + "Input")
        .addEventListener("input", () => {
            if (lastSelectedUnits[type]) {
                convert(type, lastSelectedUnits[type]);
            }


        }
        );
}

function convert(type, toUnit) {

    const input = document.getElementById(type + "Input");
    const fromUnit = document.getElementById(type + "From").value;
    const resultBox = document.getElementById(type + "Result");

    const resultEl = document.getElementById(type + "Result");

    resultEl.classList.remove("show");

    setTimeout(() => {
        resultEl.classList.add("show");
    }, 10);


    const value = parseFloat(input.value);
    if (input.value.trim() === "" || isNaN(value)) {
        resultBox.innerText = "Please enter a value";
        return;
    }
    // 🌡 TEMPERATURE SPECIAL CASE
    if (type === "temp") {
        const result = convertTemperature(value, fromUnit, toUnit);
        resultBox.innerHTML =
            `${value} ${fromUnit} = <b>${formatNumberSmart(result)}</b> ${toUnit}`;
        return;
    }


    const fromFactor = converters[type].units[fromUnit];
    const toFactor = converters[type].units[toUnit];

    // ✅ CORRECT UNIVERSAL FORMULA

    const result = value * (fromFactor / toFactor);
    const formatted = formatNumberSmart(result);

    resultBox.innerHTML =
        `${value} ${fromUnit} = <span class="highlight">${formatted}</span> ${toUnit}`;
}

// smarter formatting: normal decimal for regular numbers, scientific with superscript for very large/small numbers
function formatNumberSmart(value) {

    // agar bilkul integer hai → simple
    if (Number.isInteger(value) && Math.abs(value) < 1e12) {
        return value.toString();
    }

    // agar bohat chhota ya bohat bara number hai
    if (Math.abs(value) < 0.0001 || Math.abs(value) >= 1e6) {
        return toScientificSuperscript(value, 6);
    }

    // warna normal decimal (extra zero remove)
    return parseFloat(value.toFixed(6)).toString();
}

// converts number to scientific notation with superscript exponent for better readability
function toScientificSuperscript(num, precision = 6) {

    const expStr = num.toExponential(precision); // 1.000000e-9
    const [base, exp] = expStr.split("e");

    const exponent = exp.replace("+", "");

    return `${parseFloat(base)} × 10<sup>${exponent}</sup>`;
}
/* ================= LOGIC LAYER ENDS ================== */

/* ================= UI LAYER STARTS (PAGE NAVIGATION, EVENT HANDLERS, TOASTS) ================== */
// simple toast function to show messages
function showToast(msg) {
    const toast = document.getElementById("toast");
    toast.textContent = msg;
    toast.classList.add("show");

    setTimeout(() => toast.classList.remove("show"), 2000);
}

// copy result to clipboard
function copyResult(type) {

    const resultBox = document.getElementById(type + "Result");
    const text = resultBox.textContent;

    if (!text) {
        showToast("⚠ Nothing to copy");
        return;
    }

    navigator.clipboard.writeText(text).then(() => {
        showToast("✅ Copied to clipboard");
    });
}

// old result clear karne ka function (optional, UX ke liye)
function clearResult(type) {
    const resultBox = document.getElementById(type + "Result");
    if (resultBox) {
        resultBox.innerHTML = "";
    }
}

// page show karne ka function
function showPage(id) {
    document.querySelectorAll('.page').forEach(p =>
        p.classList.remove('active')
    );

    const target = document.getElementById(id);
    if (target) {
        target.classList.add('active');
    }
}

// converter page show karne ka function with default type option
function showConverterPage(defaultType = null) {

    document.querySelectorAll(".page")
        .forEach(p => p.classList.remove("active"));

    document.getElementById("converterPage")
        .classList.add("active");

    history.pushState({ page: "converter" }, "", "#converter");

    if (!defaultType) {
        defaultType = Object.keys(converters)[0];
    }

    currentType = defaultType;

    renderConverter(defaultType);

    // highlight correct category
    setTimeout(() => {
        document.querySelectorAll(".cat")
            .forEach(c => c.classList.remove("active"));

        const match = [...document.querySelectorAll(".cat")]
            .find(c => c.innerText === converters[defaultType].title);

        if (match) match.classList.add("active");

    }, 100);

}

// target buttons update karne ka function (jab dropdown change ho ya converter load ho)
function updateTargets(type) {

    const fromSelect = document.getElementById(type + "From");
    const targetsDiv = document.getElementById(type + "Targets");

    if (!fromSelect || !targetsDiv) return;

    const fromUnit = fromSelect.value;
    targetsDiv.innerHTML = "";

    Object.keys(converters[type].units).forEach(unit => {
        if (unit === fromUnit) return;

        const btn = document.createElement("button");
        btn.className = "target-btn";
        btn.textContent = `${fromUnit} → ${unit}`;
        btn.onclick = () => {

            // 🔥 1️⃣ Remove active from all buttons
            const allBtns = targetsDiv.querySelectorAll(".target-btn");
            allBtns.forEach(b => b.classList.remove("active"));

            // 🔥 2️⃣ Add active to clicked button
            btn.classList.add("active");

            // 🔥 3️⃣ Store selected unit
            lastSelectedUnits[type] = unit;

            // 🔥 4️⃣ Convert
            convert(type, unit);
        };

        targetsDiv.appendChild(btn);
    });
    // 🔥 Safety: agar stored unit same ho gaya dropdown change ki wajah se
    if (lastSelectedUnits[type] === fromUnit) {
        lastSelectedUnits[type] = null;
    }

    document.getElementById(type + "Result").innerHTML = "";

}


// home page show karne ka function
function goHome() {

    document.querySelectorAll(".page")
        .forEach(p => p.classList.remove("active"));

    document.getElementById("home")
        .classList.add("active");

    history.pushState({ page: "home" }, "", "#home");
}

// back/forward button handling for better navigation experience
window.onpopstate = function (event) {

    if (location.hash === "#converter") {
        showConverterPage(currentType);
    } else {
        goHome();
    }
};
/* ================= UI LAYER ENDS ================== */



document.addEventListener("DOMContentLoaded", function () {
    initApp();
});

function initApp() {
    renderHome();
    renderCategoryList("categoryList");
}










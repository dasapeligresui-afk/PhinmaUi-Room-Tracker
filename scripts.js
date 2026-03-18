let data = [];

async function initData() {
    const savedData = localStorage.getItem('ui_data_v2');
    
    if (savedData) {
        data = JSON.parse(savedData);
    } else {
        try {
            const response = await fetch('data.json');
            data = await response.json();
        } catch (error) {
            console.error("Could not load JSON file, starting empty", error);
            data = [];
        }
    }
    renderBuildings();
}

initData();
let generatedTree = null;

// Generator pohon acak
function generateRandomTree(n) {
    let nodes = [];
    let i = 0;
    while (i < n) {
        nodes.push({ children: [] });
        i = i + 1;
    }

    i = 1;
    while (i < n) {
        let parent = Math.floor(Math.random() * i);
        nodes[parent].children.push(nodes[i]);
        i = i + 1;
    }

    return nodes[0];
}

// Rekursif
function countLeafRecursive(node) {
    if (node == null) {
        return 0;
    }

    if (node.children.length === 0) {
        return 1;
    }

    let jumlah = 0;
    let i = 0;

    while (i < node.children.length) {
        jumlah = jumlah + countLeafRecursive(node.children[i]);
        i = i + 1;
    }

    return jumlah;
}

// Iteratif
function countLeafIterative(root) {
    let stack = [root];
    let jumlah = 0;

    while (stack.length > 0) {
        let node = stack.pop();

        if (node.children.length === 0) {
            jumlah = jumlah + 1;
        } else {
            let i = 0;
            while (i < node.children.length) {
                stack.push(node.children[i]);
                i = i + 1;
            }
        }
    }

    return jumlah;
}


document.getElementById("btnGenerate").onclick = function () {
    const n = parseInt(document.getElementById("inputN").value);
    generatedTree = generateRandomTree(n);
    document.getElementById("treeStatus").innerHTML =
        "Status: Pohon acak dengan " + n + " node telah dibuat.";
};

document.getElementById("btnRec").onclick = function () {
    if (!generatedTree) {
        alert("Generate tree terlebih dahulu!");
        return;
    }

    const repeat = 500; 
    let leaf = 0;

    const t1 = performance.now();
    for (let i = 0; i < repeat; i++) {
        leaf = countLeafRecursive(generatedTree);
    }
    const t2 = performance.now();

    const avgTime = (t2 - t1) / repeat;

    document.getElementById("result").innerHTML =
        "Rekursif: " + leaf +
        " leaf nodes (avg " + avgTime.toFixed(4) + " ms)";
};

document.getElementById("btnIter").onclick = function () {
    if (!generatedTree) {
        alert("Generate tree terlebih dahulu!");
        return;
    }

    const repeat = 500; 
    let leaf = 0;

    const t1 = performance.now();
    for (let i = 0; i < repeat; i++) {
        leaf = countLeafIterative(generatedTree);
    }
    const t2 = performance.now();

    const avgTime = (t2 - t1) / repeat;

    document.getElementById("result").innerHTML =
        "Iteratif: " + leaf +
        " leaf nodes (avg " + avgTime.toFixed(4) + " ms)";
};


document.getElementById("btnTest").onclick = function () {
    const sizes = [1, 10, 20, 50, 100, 500, 1000];
    const table = document.getElementById("resultTable");
    table.innerHTML = "";

    let recTimes = [];
    let iterTimes = [];

    let repeat = 500; 

    let s = 0;
    while (s < sizes.length) {
        let n = sizes[s];
        let tree = generateRandomTree(n);

        // recursive avg
        let t1 = performance.now();
        let r = 0;
        while (r < repeat) {
            countLeafRecursive(tree);
            r = r + 1;
        }
        let t2 = performance.now();
        let recAvg = (t2 - t1) / repeat;

        // iterative avg
        let t3 = performance.now();
        let k = 0;
        while (k < repeat) {
            countLeafIterative(tree);
            k = k + 1;
        }
        let t4 = performance.now();
        let iterAvg = (t4 - t3) / repeat;

        recTimes.push(recAvg);
        iterTimes.push(iterAvg);

        table.innerHTML +=
            "<tr><td>" + n +
            "</td><td>" + recAvg.toFixed(4) +
            "</td><td>" + iterAvg.toFixed(4) +
            "</td></tr>";

        s = s + 1;
    }

    new Chart(document.getElementById("chart"), {
        type: "line",
        data: {
            labels: sizes,
            datasets: [
                { label: "Recursive", data: recTimes, borderWidth: 2 },
                { label: "Iterative", data: iterTimes, borderWidth: 2 }
            ]
        }
    });
};

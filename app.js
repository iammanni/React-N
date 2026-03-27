
const parent = React.createElement("div",{id:"wrapper"},[
    React.createElement("div",{id:"parent"},React.createElement("div",{id:"child"},[
    React.createElement("h1",{id:"h1"},"h1"),React.createElement("h2",{id:"h2"},"h2")
])),React.createElement("div",{id:"parent2"},React.createElement("div",{id:"child"},[
    React.createElement("h1",{id:"h1"},"h1"),React.createElement("h2",{id:"h2"},"h2")
]))

])

const root = ReactDOM.createRoot(document.querySelector("#root"));
root.render(parent);
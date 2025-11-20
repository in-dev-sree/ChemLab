// elements.js
// Base list of periodic elements used in the simulation.
// You can freely expand this list.

const ELEMENTS = [
    {
        id: "H",
        name: "Hydrogen",
        type: "nonmetal",
        props: {
            state: "gas",
            reactivity: 8
        }
    },
    {
        id: "O",
        name: "Oxygen",
        type: "nonmetal",
        props: {
            state: "gas",
            reactivity: 7
        }
    },
    {
        id: "C",
        name: "Carbon",
        type: "nonmetal",
        props: {
            state: "solid",
            reactivity: 3
        }
    },
    {
        id: "Na",
        name: "Sodium",
        type: "metal",
        props: {
            state: "solid",
            reactivity: 9
        }
    },
    {
        id: "Cl",
        name: "Chlorine",
        type: "nonmetal",
        props: {
            state: "gas",
            reactivity: 8
        }
    }
];

// Optional: You can export this if using ES modules
// export { ELEMENTS };

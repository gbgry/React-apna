function printHello() {
    console.log("Hello!");
}

function printBye() {
    console.log("Bye!");
}

export default function Button() {
    return (
        <div style={{ display: 'flex', justifyContent: 'center', flexDirection: 'column', alignItems: 'center' }}>
        <button onClick={printHello}>Click me!</button>
        <br />
        <p onClick={printBye}>This parah is for event demo</p>
        
        </div>
        
    );
}
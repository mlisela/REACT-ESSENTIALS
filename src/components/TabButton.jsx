export default function TabButton({ children, onSelect, isActive }) {
    function handleClick() {

    }
    return (
        <li>
            <button className={isActive ? 'active' : undefined} onClick={onSelect}>{children}</button>
        </li>
    );
}
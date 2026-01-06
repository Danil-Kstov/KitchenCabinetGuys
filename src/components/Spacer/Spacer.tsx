interface SpacerProps {
    size: number
}

const Spacer = ({size}: SpacerProps) => (
    <div style={{height: size}}></div>
)

export default Spacer;
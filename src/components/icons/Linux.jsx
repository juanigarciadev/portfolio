// El Tux original de Larry Ewing (lewing@isc.tamu.edu), dibujado con The GIMP. Va en blanco y negro,
// con un borde claro para que el cuerpo negro no se pierda contra el fondo.
const Linux = ({ className = "" }) => (
    <img
        src="/icons/tux.svg"
        alt=""
        className={`${className} !h-[15px] !w-[18px] object-contain [filter:grayscale(1)_drop-shadow(0_0_0.7px_#eceef2)_drop-shadow(0_0_0.7px_#eceef2)]`}
    />
);

export default Linux;

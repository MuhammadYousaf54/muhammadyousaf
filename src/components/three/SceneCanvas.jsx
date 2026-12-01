export default function SceneCanvas() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <img
        src="/images/yousaf.jpeg"
        alt=""
        className="fixed right-[6vw] top-[20vh] aspect-square w-[min(42vw,34rem)] rounded-[50%] object-cover opacity-[0.12] max-md:right-1/2 max-md:top-[18vh] max-md:w-[min(68vw,22rem)] max-md:translate-x-1/2"
      />
    </div>
  );
}


const Donut = ({ img, indx }) => {
  return (
    <div className="relative bg-white/80 rounded-3xl p-10 flex flex-col gap-4 items-center justify-center w-72">
        {indx == 3 ? (
            <div className="third h-32 w-32"> </div>
        ) : (
            <div
            style={{ backgroundImage: `url(${img})`, backgroundSize: 150 }}
            className="h-32 w-32 bg-cover bg-center"
        >
        </div>
        )}
        
 
        <div className="space-y-3 text-center">
            <h1 className="font-bold text-2xl">Donut</h1>
            <p className="text-sm leading-6 opacity-80">
                A soft, fluffy ring of sweetness covered in colorful sprinkles.
            </p>
        </div>
    </div>
  )
}

export default Donut

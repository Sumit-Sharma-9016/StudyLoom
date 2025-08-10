function FeatureBox({icon, title, description}) {
  return (
    <div className='flex gap-8 p-5 items-center border border-[#B0B0B0] w-[85%] rounded-md'>
        <i className={`${icon} text-5xl`}></i>
        <div className='flex flex-col gap-2 w-100'>
            <h1 className='text-[1.2rem] font-semibold'>{title}</h1>
            <p className='text-[#B0B0B0] text-[0.9rem]'>{description}</p>
        </div>
    </div>
  )
}

export default FeatureBox
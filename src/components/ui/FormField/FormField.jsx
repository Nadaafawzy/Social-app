import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

export default function FormField({
    className,
    labelText,
    id,
    inputType,
    elementType,
    placeholder,
    name,
    icon,
    onChange,
    onBlur,
    value,
    error,
    touched,
    isExistError,
    options=[] }) {
    const renderElement=()=>{
        switch(elementType){
            case 'input':
                return <>
                    <input name={name} value={value} onChange={onChange} onBlur={onBlur} type={inputType} placeholder={placeholder} id={id} className={`w-full px-4 py-3 pl-10 rounded-xl bg-gray-100 focus:outline-none border border-gray-300/60 focus:border-blue-500 transition-colors duration-200 ${className}`} />
                </>
            case 'select':
                return <>
                    <select name={name} value={value} onChange={onChange} onBlur={onBlur} id={id} className={`w-full px-4 py-3 pl-10 rounded-xl bg-gray-100 focus:outline-none border border-gray-300/60 focus:border-blue-500 transition-colors duration-200 ${className}`}>
                        {options.map((option,index)=>(<option key={index} value={option.value}>{option.text}</option>))}
                    </select>
                </>
            default:
                return null;
        }
    }
    
    return <>
        <div>
            <label htmlFor={id} className='text-sm mb-1'>{labelText}</label>
            <div className='relative'>
                {renderElement()}
                <FontAwesomeIcon icon={icon} className='absolute left-4 top-1/2 -translate-y-1/2 text-gray-500' />
            </div>
            {error && touched?<p className="text-red-500 text-sm">*{error}</p>:''}
            {isExistError ? <p className="text-red-500 text-sm">*{isExistError}</p>:''}
        </div>
    </>
}


export default function Divider({text = "or continue with email", className = ""}) {
  return <>
    <div className={`${className} separator relative text-center before:w-3/10 before:h-px before:bg-gray-600 before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2 before:bg-linear-to-r before:from-transparent before:via-gray-400/40 before:to-transparent after:w-3/10 after:h-px after:bg-gray-600 after:absolute after:right-0 after:top-1/2 after:-translate-y-1/2 after:bg-linear-to-r after:from-transparent after:via-gray-400/40 after:to-transparent`}>{text}</div>
  </>
}
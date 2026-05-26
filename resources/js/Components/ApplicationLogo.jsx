import logo from "@/assets/logo.png";

export default function ApplicationLogo({ className = "h-8 w-auto text-gray-500", ...props }) {
  return (
    <img
      src={logo}
      alt="Complete in Jesus Christ Mission Church"
      width={48}
      height={48}
      className={className}
      {...props}
    />
  );
}

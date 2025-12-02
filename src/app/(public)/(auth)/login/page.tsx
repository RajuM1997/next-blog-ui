import LoginForm from "@/components/modules/auth/LoginForm";

const LoginPage = () => {
  return (
    <div className="py-30 px-4 max-w-7xl gap-4 mx-auto grid grid-cols-12 justify-center items-center">
      <div className="col-span-12 lg:col-span-12">
        <LoginForm />
      </div>
      {/* <div className="col-span-12 lg:col-span-8 relative">
        <Image
          src={"/blog-auth.webp"}
          alt="login-photo"
          width={650}
          height={600}
          className="w-full object-cover"
        />
        <div className="absolute bg-black/30 w-full h-full top-0 left-0"></div>
      </div> */}
    </div>
  );
};

export default LoginPage;

function Step1({
    register,
    errors,
    nextStep,
    watch,
    handleSubmit,
}){
    const onValid=()=>{
        nextStep();
    }
    return(
        <div>
            <h2>Personal Info</h2>

            <input 
            placeholder="First Name" 
            {...register("firstName",{
                required:"First Name Required"
            })}/>
            <p>{errors.firstName?.message}</p>

             <input 
            placeholder="Last Name" 
            {...register("lastName",{
                required:"last Name Required"
            })}/>
            <p>{errors.lastName?.message}</p>


            <input
            type="email"
            placeholder="email"
            {...register("email",{
                required:"Email required",
                pattern:{
                    value:/^\S+@\S+$/i,
                    message:"Invalid Email",
                },
            })}/>
            <p>{errors.email?.message}</p>

            <input
            type="password"
            placeholder="password"
            {...register("password",{
                required:"password ",
                minLength:{
                    value:6,
                    message:"Minimum length 6 characters"}})
            }/>
            <p>{errors.password?.message}</p>

            <input 
            type="password"
            placeholder="Confirm password"
            {...register("confirmPassword",{
                validate:(value)=>
                    value===watch("password")|| "password not match"
            })}/>
            <p>{errors.confirmPassword?.message}</p>

            <button
            type="button"
            onClick={handleSubmit(onValid)}>Next</button>





        </div>
    );
}

export default Step1;
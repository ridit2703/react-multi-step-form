import {useFieldArray} from "react-hook-form";
function Step3({
    control,
    register,
    prevStep,
    nextStep
}){
    const {
        fields,
        append,
        remove,
    }=useFieldArray({
        control,
        name:"skills"
    });
    return(
        <div>
            <h2>Skills</h2>
            {fields.map((field,index)=>(
                <div
                key={field.id}
                className="skill-row"
                >
                <input 
                placeholder="skill"
                {...register(`skills.${index}.skill`)} />

                <button
                type="button"
                onClick={()=>
                    remove(index)
                }>Delete</button>
                </div>
            ))}

            <button
            type="button"
            onClick={()=>append({skill:""})}>Add skill
            </button>

            <div className="btn-group">
                <button
                type="button"
                onClick={prevStep}>Previous</button>

                <button type="button"
                onClick={nextStep}>Next</button>
            </div>

            

        </div>
    )
}

export default Step3;
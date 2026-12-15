import FacultyGrid from "@/components/faculty/FacultyGrid";
import NoData from "@/components/ui/NoData";
import apiFetch from "@/lib/api";

export default async function FacultyList(){
    const {data, error} = await apiFetch(`faculty`);

    async function loadFaculty(params:{page?:number; search?:string, school?:string, department?:string} ){
        "use server";
        const query = new URLSearchParams();
        if(params.page) query.set('page', String(params.page))
        if(params.search) query.set('search', params.search)
        if(params.school) query.set('school', params.school);
        if(params.department) query.set('department', params.department);
        const {data, error} = await apiFetch(`faculty?${query.toString()}`);
        if(error) throw new Error("Failed to load more faculty");
        return data.data;
    }

    if (error || !data?.data) {
        return (
            <NoData
                heading="Faculty data unavailable"
                para={error ?? "Please check back soon."}
            />
        );
    }

    const facultyData = data.data;

    return(
        <FacultyGrid data={facultyData} loadFacultyAction={loadFaculty} />
    )
}
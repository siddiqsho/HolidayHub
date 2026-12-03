export interface IDate{
    local:string
}
export interface IHoliday{
    name:string
    date:IDate
}

export interface ICountry{
    slug:string
    name:string
    upcoming?:IHoliday[]
}


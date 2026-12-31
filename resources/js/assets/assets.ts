import { BriefcaseBusiness, Building, Clock, Contact, Landmark, Shield, User2 } from 'lucide-react';
import logo from '../assets/logo.png'
import logo_dark from '../assets/logo_dark.png'
import default_profile from '../assets/default_profile.png'

export const assets = { logo, logo_dark, default_profile };

export const CURRENCY = '₹'
export const EPF_PERC = 0.10
export const INS_PERC = 0.05
export const FIN_SAL_PERC = 0.85

// Employee Form Select Option 
export const GENDER_OPTIONS = [
    { value: 'male', name: "Male" },
    { value: 'female', name: "Female" },
    { value: 'other', name: "Other" },
]

export const MARITAL_STATUS_OPTIONS = [
    { value: 'Married', name: 'Married' },
    { value: 'Unmarried', name: 'Unmarried' },
    { value: 'Divorced', name: 'Divorced' },
    { value: 'Widowed', name: 'Widowed' },
];

export const STATES_OPTIONS = [
    { value: 'Andhra Pradesh', name: 'Andhra Pradesh' },
    { value: 'Arunachal Pradesh', name: 'Arunachal Pradesh' },
    { value: 'Assam', name: 'Assam' },
    { value: 'Bihar', name: 'Bihar' },
    { value: 'Chhattisgarh', name: 'Chhattisgarh' },
    { value: 'Goa', name: 'Goa' },
    { value: 'Gujarat', name: 'Gujarat' },
    { value: 'Haryana', name: 'Haryana' },
    { value: 'Himachal Pradesh', name: 'Himachal Pradesh' },
    { value: 'Jharkhand', name: 'Jharkhand' },
    { value: 'Karnataka', name: 'Karnataka' },
    { value: 'Kerala', name: 'Kerala' },
    { value: 'Madhya Pradesh', name: 'Madhya Pradesh' },
    { value: 'Maharashtra', name: 'Maharashtra' },
    { value: 'Manipur', name: 'Manipur' },
    { value: 'Meghalaya', name: 'Meghalaya' },
    { value: 'Mizoram', name: 'Mizoram' },
    { value: 'Nagaland', name: 'Nagaland' },
    { value: 'Odisha', name: 'Odisha' },
    { value: 'Punjab', name: 'Punjab' },
    { value: 'Rajasthan', name: 'Rajasthan' },
    { value: 'Sikkim', name: 'Sikkim' },
    { value: 'Tamil Nadu', name: 'Tamil Nadu' },
    { value: 'Telangana', name: 'Telangana' },
    { value: 'Tripura', name: 'Tripura' },
    { value: 'Uttar Pradesh', name: 'Uttar Pradesh' },
    { value: 'Uttarakhand', name: 'Uttarakhand' },
    { value: 'West Bengal', name: 'West Bengal' },

    // Union Territories
    { value: 'Andaman and Nicobar Islands', name: 'Andaman and Nicobar Islands' },
    { value: 'Chandigarh', name: 'Chandigarh' },
    { value: 'Dadra and Nagar Haveli', name: 'Dadra and Nagar Haveli' },
    { value: 'Daman and Diu', name: ' Daman and Diu' },
    { value: 'Delhi', name: 'Delhi' },
    { value: 'Jammu and Kashmir', name: 'Jammu and Kashmir' },
    { value: 'Ladakh', name: 'Ladakh' },
    { value: 'Lakshadweep', name: 'Lakshadweep' },
    { value: 'Puducherry', name: 'Puducherry' },
];

export const EMP_ADD_IMAGE = {
    label: "Employee Image",
    instructions: [
        "Upload an image smaller than 200 KB.",
        "Supported formats: JPG, JPEG, and PNG only.",
        "Recommended aspect ratio: 1:1"
    ]
}

export const EMP_DETAILS = {
    head: "Employee Profile",
    head_desc: "View and manage employee imformation, compensation and documents.",

    sub_head1: {
        head: "Personal Information",
        icon: User2
    },
    sub_head2: {
        head: "Contact Information",
        icon: Contact
    },
    sub_head3: {
        head: "Identity and Verification",
        icon: Shield
    },
    sub_head4: {
        head: "Employment Summary",
        icon: BriefcaseBusiness
    },
    sub_head5: {
        head: "Employment Summary",
        icon: Clock
    }
}

export const EMPLOYMENT_STATUS_OPTIONS = [
    { value: 'Active', name: 'Active' },
    { value: 'On Probation', name: 'On Probation' },
];

export const UPDATE_EMPLOYMENT_STATUS_OPTIONS = [
    { value: 'Active', name: 'Active' },
    { value: 'On Probation', name: 'On Probation' },
    { value: 'Notice Period', name: 'Notice Period' },
    { value: 'On Leave', name: 'On Leave' },
    { value: 'Suspended', name: 'Suspended' },
    { value: 'Resigned', name: 'Resigned' },
    { value: 'Terminated', name: 'Terminated' },
    { value: 'Retired', name: 'Retired' },
];

export const WORK_LOCATION_OPTIONS = [
    { value: 'Office', name: 'Office' },
    { value: 'Remote', name: 'Remote' },
    { value: 'Hybrid', name: 'Hybrid' }
];

export const EMPLOYMENT_TYPE_OPTIONS = [
    { value: 'Permanent', name: 'Permanent' },
    { value: 'Contract', name: 'Contract' },
    { value: 'Temporary', name: 'Temporary' },
    { value: 'Part-Time', name: 'Part-Time' },
    { value: 'Internship', name: 'Internship' },
    { value: 'Apprenticeship', name: 'Apprenticeship' },
    { value: 'Consultant', name: 'Consultant' },
];

export const IDENTIFICATION_TYPE_OPTIONS = [
    { value: 'aadhaar', name: 'Aadhaar' },
    { value: 'driving_licence', name: 'Driving Licence' },
    { value: 'voter_id', name: 'Voter ID' },
    { value: 'passport', name: 'Passport' },
];

export const ADDRESS_TYPE_OPTIONS = [
    { value: 'aadhaar', name: 'Aadhaar' },
    { value: 'driving_licence', name: 'Driving Licence' },
    { value: 'voter_id', name: 'Voter ID' },
    { value: 'passport', name: 'Passport' },
];



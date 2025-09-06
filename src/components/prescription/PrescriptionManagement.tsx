import { useEffect } from 'react';
import Cookies from 'js-cookie';
import { getHospitalById } from '../../services/hospitalService.ts';
import DefaultPrescriptionICardInner from "./DefaultPrescriptionICardInner.tsx";
import DefaultSecondPrescriptionCardInner from "./DefaultSecondPrescriptionCardInner.tsx";
import DefaultCustomCardInner from "./DefaultCustomCardInner.tsx";

export default function PrescriptionManagement() {
    useEffect(() => {
        const fetchHospitalDetails = async () => {
            const currentUserString = Cookies.get('currentUser');
            let hospitalId = '';

            if (currentUserString) {
                try {
                    const currentUser = JSON.parse(currentUserString);
                    hospitalId = currentUser?.hospital?._id || '';
                } catch (err) {
                    console.error('❌ Failed to parse currentUser cookie:', err);
                    return;
                }
            }

            if (hospitalId) {
                try {
                    const hospitalResponse: any = await getHospitalById(hospitalId);
                    const hospital = hospitalResponse.data;

                    console.log('🏥 Hospital Details:', hospital);

                    // ✅ Save summary to cookie
                    const summary = {
                        businessName: hospital.businessName || '',
                        logoUrl: hospital.logo?.url || '',
                        address: hospital.address || '',
                    };

                    Cookies.remove('hospitalSummary');
                    Cookies.set('hospitalSummary', JSON.stringify(summary), { expires: 7 });
                    console.log('✅ Saved hospital summary to cookies:', summary);

                    // ✅ Save prescription themes to cookie
                    if (Array.isArray(hospital.prescriptionTheme)) {
                        Cookies.remove('prescriptionThemes');
                        Cookies.set('prescriptionThemes', JSON.stringify(hospital.prescriptionTheme), { expires: 7 });
                        console.log('✅ Saved prescription themes to cookies:', hospital.prescriptionTheme);
                    }

                } catch (err) {
                    console.error('❌ Failed to fetch hospital details:', err);
                }
            } else {
                console.log('⚠️ No hospitalId found, skipping hospital fetch.');
            }
        };

        fetchHospitalDetails();
    }, []);

    return (
        <div className="flex flex-col justify-center items-center bg-gray-50 min-h-[81vh] px-4 sm:px-6 lg:px-10 py-10">
            <h2 className="text-2xl font-bold mb-8 text-center">Prescription Management</h2>

            <div className="flex flex-col sm:flex-row flex-wrap gap-6 items-center justify-center w-full">
                <DefaultPrescriptionICardInner />
                <DefaultSecondPrescriptionCardInner />
                <DefaultCustomCardInner />
            </div>
        </div>
    );
}

import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  CheckCircle2,
  FileUp,
  Printer,
  RotateCcw,
  ShieldCheck,
  Upload,
} from 'lucide-react';
import { CLASSES, SITE_INFO, UI_STRINGS } from '../data/siteData';
import { useLanguage } from '../context/LanguageContext';
import { PageSEO } from '../components/layout/PageSEO';
import { PageBanner } from '../components/layout/PageBanner';

interface FormData {
  studentNameBn: string;
  studentNameEn: string;
  dob: string;
  gender: string;
  applyingClass: string;
  previousSchool: string;
  fatherName: string;
  fatherPhone: string;
  motherName: string;
  motherPhone: string;
  email: string;
  presentAddress: string;
  permanentAddress: string;
  agreed: boolean;
}

interface FormErrors {
  [key: string]: string;
}

export function AdmissionFormPage() {
  const { lang, t } = useLanguage();
  const [searchParams] = useSearchParams();
  const preselectedClass = searchParams.get('class') ?? '';

  const [form, setForm] = useState<FormData>({
    studentNameBn: '',
    studentNameEn: '',
    dob: '',
    gender: '',
    applyingClass: CLASSES.some((c) => c.slug === preselectedClass) ? preselectedClass : '',
    previousSchool: '',
    fatherName: '',
    fatherPhone: '',
    motherName: '',
    motherPhone: '',
    email: '',
    presentAddress: '',
    permanentAddress: '',
    agreed: false,
  });

  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [birthCertFile, setBirthCertFile] = useState<File | null>(null);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedAppNo, setSubmittedAppNo] = useState<string | null>(null);

  const handleFieldChange = (field: keyof FormData, value: string | boolean) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const validate = (): boolean => {
    const e: FormErrors = {};
    const req = (bn: string, en: string) => (lang === 'bn' ? bn : en);

    if (!form.studentNameBn.trim() && !form.studentNameEn.trim()) {
      e.studentNameBn = req(
        'শিক্ষার্থীর নাম (বাংলা বা ইংরেজি) অবশ্যই লিখুন।',
        'Please enter the student’s name.'
      );
    }
    if (!form.dob) {
      e.dob = req('জন্ম তারিখ নির্বাচন করুন।', 'Please select date of birth.');
    }
    if (!form.gender) {
      e.gender = req('লিঙ্গ নির্বাচন করুন।', 'Please select gender.');
    }
    if (!form.applyingClass) {
      e.applyingClass = req('কোন শ্রেণিতে ভর্তি ইচ্ছুক তা নির্বাচন করুন।', 'Please select a class.');
    }
    if (!form.fatherName.trim()) {
      e.fatherName = req('পিতার নাম লিখুন।', "Father's name is required.");
    }
    if (!form.fatherPhone.trim() || form.fatherPhone.replace(/\D/g, '').length < 10) {
      e.fatherPhone = req('সঠিক মোবাইল নম্বর দিন (কমপক্ষে ১০ সংখ্যা)।', 'Enter a valid phone number.');
    }
    if (!form.motherName.trim()) {
      e.motherName = req('মাতার নাম লিখুন।', "Mother's name is required.");
    }
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      e.email = req('সঠিক ইমেইল ঠিকানা লিখুন।', 'Enter a valid email address.');
    }
    if (!form.presentAddress.trim()) {
      e.presentAddress = req('বর্তমান ঠিকানা লিখুন।', 'Present address is required.');
    }
    if (!photoFile) {
      e.photo = req('শিক্ষার্থীর ছবি আপলোড করুন।', 'Please upload the student photo.');
    }
    if (!birthCertFile) {
      e.birthCert = req('জন্মনিবন্ধন সনদ আপলোড করুন।', 'Please upload the birth certificate.');
    }
    if (!form.agreed) {
      e.agreed = req(
        'আবেদন জমা দিতে নিয়মাবলী ও ঘোষণাপত্রে সম্মতি দিন।',
        'You must agree to the school rules and declaration.'
      );
    }

    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const randomDigits = Math.floor(1000 + Math.random() * 9000);
    const appNo = `UIS-2027-${randomDigits}`;
    setSubmittedAppNo(appNo);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const selectedClassObj = CLASSES.find((c) => c.slug === form.applyingClass);

  const resetForm = () => {
    setForm({
      studentNameBn: '',
      studentNameEn: '',
      dob: '',
      gender: '',
      applyingClass: '',
      previousSchool: '',
      fatherName: '',
      fatherPhone: '',
      motherName: '',
      motherPhone: '',
      email: '',
      presentAddress: '',
      permanentAddress: '',
      agreed: false,
    });
    setPhotoFile(null);
    setBirthCertFile(null);
    setErrors({});
    setSubmittedAppNo(null);
  };

  if (submittedAppNo) {
    return (
      <>
        <PageSEO
          title={`${lang === 'bn' ? 'আবেদন সফল' : 'Application Submitted'} – ${t(SITE_INFO.name)}`}
          description={t(SITE_INFO.admissionBadge)}
        />
        <section className="py-16 md:py-24 bg-[#FAF7F0] min-h-[70vh]">
          <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white rounded-3xl border border-[#C9A24B]/40 p-8 sm:p-10 shadow-md text-center space-y-5">
              <div className="w-16 h-16 rounded-full bg-[#E8F1EC] text-[#0B4D3A] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#0B4D3A]">
                {lang === 'bn'
                  ? 'ভর্তি আবেদন সফলভাবে গৃহীত হয়েছে!'
                  : 'Application Submitted Successfully!'}
              </h1>
              <p className="text-sm sm:text-base text-[#3F554C]">
                {lang === 'bn'
                  ? 'জাযাকাল্লাহু খাইর! অনুগ্রহ করে নিচের আবেদন নম্বরটি সংরক্ষণ করুন এবং স্কুল অফিস থেকে যোগাযোগের সময় এটি উল্লেখ করুন।'
                  : 'JazakAllahu Khair! Please save your application number below for future communication with the school office.'}
              </p>

              <div className="bg-[#0B4D3A] text-[#FAF7F0] rounded-2xl p-5 inline-block w-full max-w-sm">
                <p className="text-xs text-[#E8D29B] mb-1">
                  {lang === 'bn' ? 'আবেদন নম্বর (Application No.)' : 'Application Number'}
                </p>
                <p className="font-display text-2xl sm:text-3xl font-bold tracking-wider tabular-nums text-[#E8D29B]">
                  {submittedAppNo}
                </p>
              </div>

              <div className="bg-[#FAF7F0] rounded-2xl border border-[#0B4D3A]/10 p-5 text-left text-sm space-y-2">
                <p>
                  <strong className="text-[#0B4D3A]">{lang === 'bn' ? 'শিক্ষার্থীর নাম:' : 'Student:'}</strong>{' '}
                  {form.studentNameBn || form.studentNameEn}
                </p>
                <p>
                  <strong className="text-[#0B4D3A]">{lang === 'bn' ? 'আবেদনকৃত শ্রেণি:' : 'Class:'}</strong>{' '}
                  {selectedClassObj ? t(selectedClassObj.name) : form.applyingClass}
                </p>
                <p>
                  <strong className="text-[#0B4D3A]">{lang === 'bn' ? 'অভিভাবকের মোবাইল:' : 'Parent Phone:'}</strong>{' '}
                  {form.fatherPhone}
                </p>
              </div>

              <div className="flex flex-wrap justify-center gap-3 pt-3 print:hidden">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0B4D3A] text-[#FAF7F0] text-sm font-semibold hover:bg-[#073528] transition-colors cursor-pointer"
                >
                  <Printer className="w-4 h-4 text-[#E8D29B]" />
                  <span>{lang === 'bn' ? 'প্রিন্ট করুন' : 'Print Receipt'}</span>
                </button>
                <button
                  type="button"
                  onClick={resetForm}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-[#0B4D3A]/20 text-[#0B4D3A] text-sm font-semibold hover:bg-[#E8F1EC] transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>{lang === 'bn' ? 'নতুন আবেদন' : 'New Application'}</span>
                </button>
                <Link
                  to="/"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#C9A24B] text-[#073528] text-sm font-bold hover:bg-[#B89038] transition-colors"
                >
                  <span>{t(UI_STRINGS.common.backToHome)}</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <PageSEO
        title={`${t(UI_STRINGS.nav.admissionForm)} – ${t(SITE_INFO.name)}`}
        description={
          lang === 'bn'
            ? 'উদয়ন ইসলামিক স্কুলে ২০২৭ শিক্ষাবর্ষের অনলাইন ভর্তি আবেদন ফরম পূরণ করুন।'
            : 'Complete the online admission application form for Udayan Islamic School Session 2027.'
        }
      />
      <PageBanner
        arabic="بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ"
        title={lang === 'bn' ? 'অনলাইন ভর্তি আবেদন ফরম' : 'Online Admission Application'}
        subtitle={t(SITE_INFO.admissionBadge)}
        breadcrumb={t(UI_STRINGS.nav.admissionForm)}
      />

      <section className="py-12 md:py-18 bg-[#FAF7F0]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="bg-white rounded-3xl border border-[#C9A24B]/30 p-6 sm:p-10 shadow-xs space-y-10"
          >
            {/* Section 1: Student Info */}
            <fieldset className="space-y-5">
              <legend className="font-display text-xl font-bold text-[#0B4D3A] pb-2 border-b border-[#C9A24B]/30 w-full">
                {lang === 'bn' ? '১. শিক্ষার্থীর তথ্য' : '1. Student Information'}
              </legend>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="studentNameBn" className="block text-sm font-semibold text-[#0B4D3A] mb-1.5">
                    {lang === 'bn' ? 'শিক্ষার্থীর নাম (বাংলায়)' : 'Student Name (Bangla)'} *
                  </label>
                  <input
                    id="studentNameBn"
                    type="text"
                    value={form.studentNameBn}
                    onChange={(e) => handleFieldChange('studentNameBn', e.target.value)}
                    placeholder={lang === 'bn' ? 'যেমন: আব্দুল্লাহ আল মামুন' : 'e.g. আব্দুল্লাহ'}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#0B4D3A]/20 text-sm focus:border-[#0B4D3A] outline-none"
                  />
                  {errors.studentNameBn && <p className="text-xs text-red-700 mt-1">{errors.studentNameBn}</p>}
                </div>

                <div>
                  <label htmlFor="studentNameEn" className="block text-sm font-semibold text-[#0B4D3A] mb-1.5">
                    {lang === 'bn' ? 'শিক্ষার্থীর নাম (ইংরেজিতে)' : 'Student Name (English)'}
                  </label>
                  <input
                    id="studentNameEn"
                    type="text"
                    value={form.studentNameEn}
                    onChange={(e) => handleFieldChange('studentNameEn', e.target.value)}
                    placeholder="e.g. Abdullah Al Mamun"
                    className="w-full px-4 py-2.5 rounded-xl border border-[#0B4D3A]/20 text-sm focus:border-[#0B4D3A] outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="dob" className="block text-sm font-semibold text-[#0B4D3A] mb-1.5">
                    {lang === 'bn' ? 'জন্ম তারিখ' : 'Date of Birth'} *
                  </label>
                  <input
                    id="dob"
                    type="date"
                    value={form.dob}
                    onChange={(e) => handleFieldChange('dob', e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#0B4D3A]/20 text-sm focus:border-[#0B4D3A] outline-none"
                  />
                  {errors.dob && <p className="text-xs text-red-700 mt-1">{errors.dob}</p>}
                </div>

                <div>
                  <label htmlFor="gender" className="block text-sm font-semibold text-[#0B4D3A] mb-1.5">
                    {lang === 'bn' ? 'লিঙ্গ' : 'Gender'} *
                  </label>
                  <select
                    id="gender"
                    value={form.gender}
                    onChange={(e) => handleFieldChange('gender', e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#0B4D3A]/20 text-sm bg-white focus:border-[#0B4D3A] outline-none"
                  >
                    <option value="">{lang === 'bn' ? 'নির্বাচন করুন' : 'Select'}</option>
                    <option value="male">{lang === 'bn' ? 'ছাত্র (ছেলে)' : 'Boy'}</option>
                    <option value="female">{lang === 'bn' ? 'ছাত্রী (মেয়ে)' : 'Girl'}</option>
                  </select>
                  {errors.gender && <p className="text-xs text-red-700 mt-1">{errors.gender}</p>}
                </div>

                <div>
                  <label htmlFor="applyingClass" className="block text-sm font-semibold text-[#0B4D3A] mb-1.5">
                    {lang === 'bn' ? 'ভর্তি ইচ্ছুক শ্রেণি' : 'Applying for Class'} *
                  </label>
                  <select
                    id="applyingClass"
                    value={form.applyingClass}
                    onChange={(e) => handleFieldChange('applyingClass', e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#0B4D3A]/20 text-sm bg-white focus:border-[#0B4D3A] outline-none"
                  >
                    <option value="">{lang === 'bn' ? 'শ্রেণি নির্বাচন করুন' : 'Select Class'}</option>
                    {CLASSES.map((cls) => (
                      <option key={cls.id} value={cls.slug}>
                        {t(cls.name)} ({t(cls.time)})
                      </option>
                    ))}
                  </select>
                  {errors.applyingClass && <p className="text-xs text-red-700 mt-1">{errors.applyingClass}</p>}
                </div>

                <div>
                  <label htmlFor="previousSchool" className="block text-sm font-semibold text-[#0B4D3A] mb-1.5">
                    {lang === 'bn' ? 'পূর্ববর্তী স্কুল (যদি থাকে)' : 'Previous School (Optional)'}
                  </label>
                  <input
                    id="previousSchool"
                    type="text"
                    value={form.previousSchool}
                    onChange={(e) => handleFieldChange('previousSchool', e.target.value)}
                    placeholder={lang === 'bn' ? 'বিদ্যালয়ের নাম লিখুন' : 'School name'}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#0B4D3A]/20 text-sm focus:border-[#0B4D3A] outline-none"
                  />
                </div>
              </div>
            </fieldset>

            {/* Section 2: Parent Info */}
            <fieldset className="space-y-5">
              <legend className="font-display text-xl font-bold text-[#0B4D3A] pb-2 border-b border-[#C9A24B]/30 w-full">
                {lang === 'bn' ? '২. অভিভাবকের তথ্য' : '2. Parent / Guardian Information'}
              </legend>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="fatherName" className="block text-sm font-semibold text-[#0B4D3A] mb-1.5">
                    {lang === 'bn' ? 'পিতার নাম' : "Father's Name"} *
                  </label>
                  <input
                    id="fatherName"
                    type="text"
                    value={form.fatherName}
                    onChange={(e) => handleFieldChange('fatherName', e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#0B4D3A]/20 text-sm focus:border-[#0B4D3A] outline-none"
                  />
                  {errors.fatherName && <p className="text-xs text-red-700 mt-1">{errors.fatherName}</p>}
                </div>

                <div>
                  <label htmlFor="fatherPhone" className="block text-sm font-semibold text-[#0B4D3A] mb-1.5">
                    {lang === 'bn' ? 'পিতার মোবাইল / হোয়াটসঅ্যাপ' : "Father's Phone / WhatsApp"} *
                  </label>
                  <input
                    id="fatherPhone"
                    type="tel"
                    value={form.fatherPhone}
                    onChange={(e) => handleFieldChange('fatherPhone', e.target.value)}
                    placeholder="01XXXXXXXXX"
                    className="w-full px-4 py-2.5 rounded-xl border border-[#0B4D3A]/20 text-sm focus:border-[#0B4D3A] outline-none"
                  />
                  {errors.fatherPhone && <p className="text-xs text-red-700 mt-1">{errors.fatherPhone}</p>}
                </div>

                <div>
                  <label htmlFor="motherName" className="block text-sm font-semibold text-[#0B4D3A] mb-1.5">
                    {lang === 'bn' ? 'মাতার নাম' : "Mother's Name"} *
                  </label>
                  <input
                    id="motherName"
                    type="text"
                    value={form.motherName}
                    onChange={(e) => handleFieldChange('motherName', e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#0B4D3A]/20 text-sm focus:border-[#0B4D3A] outline-none"
                  />
                  {errors.motherName && <p className="text-xs text-red-700 mt-1">{errors.motherName}</p>}
                </div>

                <div>
                  <label htmlFor="motherPhone" className="block text-sm font-semibold text-[#0B4D3A] mb-1.5">
                    {lang === 'bn' ? 'মাতার মোবাইল (ঐচ্ছিক)' : "Mother's Phone (Optional)"}
                  </label>
                  <input
                    id="motherPhone"
                    type="tel"
                    value={form.motherPhone}
                    onChange={(e) => handleFieldChange('motherPhone', e.target.value)}
                    placeholder="01XXXXXXXXX"
                    className="w-full px-4 py-2.5 rounded-xl border border-[#0B4D3A]/20 text-sm focus:border-[#0B4D3A] outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="email" className="block text-sm font-semibold text-[#0B4D3A] mb-1.5">
                    {lang === 'bn' ? 'ইমেইল (ঐচ্ছিক)' : 'Email Address (Optional)'}
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={form.email}
                    onChange={(e) => handleFieldChange('email', e.target.value)}
                    placeholder="example@email.com"
                    className="w-full px-4 py-2.5 rounded-xl border border-[#0B4D3A]/20 text-sm focus:border-[#0B4D3A] outline-none"
                  />
                  {errors.email && <p className="text-xs text-red-700 mt-1">{errors.email}</p>}
                </div>
              </div>
            </fieldset>

            {/* Section 3: Address */}
            <fieldset className="space-y-5">
              <legend className="font-display text-xl font-bold text-[#0B4D3A] pb-2 border-b border-[#C9A24B]/30 w-full">
                {lang === 'bn' ? '৩. ঠিকানা' : '3. Address Details'}
              </legend>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="presentAddress" className="block text-sm font-semibold text-[#0B4D3A] mb-1.5">
                    {lang === 'bn' ? 'বর্তমান ঠিকানা' : 'Present Address'} *
                  </label>
                  <textarea
                    id="presentAddress"
                    rows={3}
                    value={form.presentAddress}
                    onChange={(e) => handleFieldChange('presentAddress', e.target.value)}
                    placeholder={lang === 'bn' ? 'বাসা, রোড, এলাকা, জেলা' : 'House, road, area, district'}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#0B4D3A]/20 text-sm focus:border-[#0B4D3A] outline-none resize-y"
                  />
                  {errors.presentAddress && <p className="text-xs text-red-700 mt-1">{errors.presentAddress}</p>}
                </div>

                <div>
                  <label htmlFor="permanentAddress" className="block text-sm font-semibold text-[#0B4D3A] mb-1.5">
                    {lang === 'bn' ? 'স্থায়ী ঠিকানা (ভিন্ন হলে)' : 'Permanent Address (if different)'}
                  </label>
                  <textarea
                    id="permanentAddress"
                    rows={3}
                    value={form.permanentAddress}
                    onChange={(e) => handleFieldChange('permanentAddress', e.target.value)}
                    placeholder={lang === 'bn' ? 'গ্রাম/এলাকা, থানা, জেলা' : 'Village/area, thana, district'}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#0B4D3A]/20 text-sm focus:border-[#0B4D3A] outline-none resize-y"
                  />
                </div>
              </div>
            </fieldset>

            {/* Section 4: Document Uploads */}
            <fieldset className="space-y-5">
              <legend className="font-display text-xl font-bold text-[#0B4D3A] pb-2 border-b border-[#C9A24B]/30 w-full">
                {lang === 'bn' ? '৪. কাগজপত্র আপলোড' : '4. Document Uploads'}
              </legend>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <label className="block bg-[#FAF7F0] rounded-2xl border-2 border-dashed border-[#C9A24B]/50 hover:border-[#0B4D3A] p-5 text-center cursor-pointer transition-colors">
                  <Upload className="w-6 h-6 text-[#0B4D3A] mx-auto mb-2" />
                  <span className="block text-sm font-semibold text-[#0B4D3A]">
                    {lang === 'bn' ? 'শিক্ষার্থীর পাসপোর্ট ছবি *' : 'Student Passport Photo *'}
                  </span>
                  <span className="block text-xs text-[#3F554C] mt-1">
                    {photoFile ? photoFile.name : lang === 'bn' ? 'JPG / PNG ফাইল নির্বাচন করুন' : 'Choose JPG or PNG file'}
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    className="sr-only"
                    onChange={(e) => {
                      const f = e.target.files?.[0] ?? null;
                      setPhotoFile(f);
                      if (errors.photo) {
                        setErrors((prev) => {
                          const n = { ...prev };
                          delete n.photo;
                          return n;
                        });
                      }
                    }}
                  />
                  {errors.photo && <p className="text-xs text-red-700 mt-2">{errors.photo}</p>}
                </label>

                <label className="block bg-[#FAF7F0] rounded-2xl border-2 border-dashed border-[#C9A24B]/50 hover:border-[#0B4D3A] p-5 text-center cursor-pointer transition-colors">
                  <FileUp className="w-6 h-6 text-[#0B4D3A] mx-auto mb-2" />
                  <span className="block text-sm font-semibold text-[#0B4D3A]">
                    {lang === 'bn' ? 'জন্মনিবন্ধন সনদ *' : 'Birth Certificate *'}
                  </span>
                  <span className="block text-xs text-[#3F554C] mt-1">
                    {birthCertFile ? birthCertFile.name : lang === 'bn' ? 'PDF / JPG / PNG নির্বাচন করুন' : 'Choose PDF, JPG, or PNG'}
                  </span>
                  <input
                    type="file"
                    accept="image/*,.pdf"
                    className="sr-only"
                    onChange={(e) => {
                      const f = e.target.files?.[0] ?? null;
                      setBirthCertFile(f);
                      if (errors.birthCert) {
                        setErrors((prev) => {
                          const n = { ...prev };
                          delete n.birthCert;
                          return n;
                        });
                      }
                    }}
                  />
                  {errors.birthCert && <p className="text-xs text-red-700 mt-2">{errors.birthCert}</p>}
                </label>
              </div>
            </fieldset>

            {/* Section 5: Rules & Declaration */}
            <div className="bg-[#E8F1EC]/70 rounded-2xl border border-[#0B4D3A]/15 p-5 space-y-3">
              <div className="flex items-start gap-2.5 text-sm text-[#0B4D3A] font-semibold">
                <ShieldCheck className="w-5 h-5 shrink-0 mt-0.5 text-[#0B4D3A]" />
                <span>{lang === 'bn' ? 'নিয়মাবলী ও ঘোষণাপত্র' : 'Rules & Declaration'}</span>
              </div>
              <label className="flex items-start gap-3 cursor-pointer text-xs sm:text-sm text-[#10261E] leading-relaxed">
                <input
                  type="checkbox"
                  checked={form.agreed}
                  onChange={(e) => handleFieldChange('agreed', e.target.checked)}
                  className="mt-1 w-4 h-4 accent-[#0B4D3A] shrink-0"
                />
                <span>
                  {lang === 'bn'
                    ? 'আমি অঙ্গীকার করছি যে উপরে প্রদত্ত সকল তথ্য সঠিক। আমি উদয়ন ইসলামিক স্কুলের নিয়ম-শৃঙ্খলা, পাঠদান পদ্ধতি এবং অভিভাবক নীতিমালা মেনে চলতে সম্মত।'
                    : 'I declare that all information provided above is true and accurate. I agree to abide by the rules, discipline, and parent policies of Udayan Islamic School.'}
                </span>
              </label>
              {errors.agreed && <p className="text-xs text-red-700">{errors.agreed}</p>}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <p className="text-xs text-[#3F554C]">
                {lang === 'bn'
                  ? '* চিহ্নিত ঘরগুলো অবশ্যই পূরণ করতে হবে।'
                  : 'Fields marked with * are required.'}
              </p>
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-[#C9A24B] text-[#073528] font-display text-base font-bold hover:bg-[#B89038] transition-colors shadow-sm cursor-pointer"
              >
                <span>{lang === 'bn' ? 'আবেদন জমা দিন' : 'Submit Application'}</span>
              </button>
            </div>
          </form>
        </div>
      </section>
    </>
  );
}

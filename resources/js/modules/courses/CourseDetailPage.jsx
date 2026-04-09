import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Clock, Users, Star, BookOpen, Loader2 } from 'lucide-react';
import { courseApi } from './services/courseApi';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';

const CourseDetailPage = () => {
    const { id, slug } = useParams();
    const [course, setCourse] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchCourse = async () => {
            try {
                const response = await courseApi.getById(id);
                setCourse(response.data.course); // <-- note nested 'course' from controller
            } catch (error) {
                console.error("Lỗi khi tải khóa học:", error);
                // Mock data in case API fails
                setCourse({
                    title: "Khóa học chưa được tìm thấy",
                    description: "Không thể tải nội dung khóa học. Vui lòng thử lại sau.",
                    price: 0,
                    thumbnail: null,
                });
            } finally {
                setLoading(false);
            }
        };
        if (id) fetchCourse();
    }, [id]);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <Loader2 size={48} className="animate-spin text-blue-600" />
            </div>
        );
    }

    return (
        <div className="bg-gray-50 min-h-screen pt-24 pb-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <Link to="/courses" className="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium mb-6 transition-colors">
                    <ArrowLeft size={18} className="mr-2" /> Về danh sách khóa học
                </Link>

                <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
                    <div className="md:flex">
                        <div className="md:w-1/2 p-8 lg:p-12 flex flex-col justify-center bg-gradient-to-br from-blue-900 to-indigo-800 text-white relative overflow-hidden">
                            <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 rounded-full bg-blue-500 opacity-20 blur-3xl"></div>
                            <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-64 h-64 rounded-full bg-indigo-500 opacity-20 blur-3xl"></div>
                            
                            <h1 className="text-4xl md:text-5xl font-extrabold mb-6 leading-tight relative z-10">
                                {course?.title || 'Đang cập nhật...'}
                            </h1>
                            
                            <div className="flex flex-wrap items-center gap-6 mb-8 text-blue-100 relative z-10">
                                <div className="flex items-center gap-2">
                                    <Clock size={18} /> <span>12 Tuần</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Users size={18} /> <span>150+ Học viên</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Star size={18} className="text-yellow-400" /> <span>4.9/5.0</span>
                                </div>
                            </div>
                            
                            <div className="mb-8 relative z-10">
                                <span className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-yellow-300 to-yellow-500">
                                    {course?.price ? new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(course.price) : 'Miễn phí'}
                                </span>
                            </div>
                            
                            <button className="relative z-10 bg-white text-blue-900 px-8 py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 w-full md:w-auto text-center">
                                Đăng ký học ngay
                            </button>
                        </div>
                        
                        <div className="md:w-1/2 p-8 lg:p-12">
                            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                                <BookOpen className="text-blue-600" />
                                Chi tiết khóa học
                            </h2>
                            <div className="prose prose-blue max-w-none text-gray-600 leading-relaxed text-lg">
                                {course?.description ? (
                                    <p>{course.description}</p>
                                ) : (
                                    <p>Khóa học này sẽ cung cấp cho bạn những kiến thức chi tiết và bài bản nhất. Chúng tôi đang cập nhật thêm nội dung. Vui lòng quay lại sau nhé!</p>
                                )}
                            </div>
                            
                            <div className="mt-10 border-t border-gray-100 pt-8">
                                <h3 className="text-xl font-semibold text-gray-900 mb-4">Bạn sẽ học được gì?</h3>
                                <ul className="space-y-3">
                                    {[1, 2, 3, 4].map((i) => (
                                        <li key={i} className="flex items-start gap-3">
                                            <div className="mt-1 w-5 h-5 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center flex-shrink-0">
                                                <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg>
                                            </div>
                                            <span className="text-gray-600">Kiến thức nền tảng và chuyên sâu về lĩnh vực này.</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CourseDetailPage;

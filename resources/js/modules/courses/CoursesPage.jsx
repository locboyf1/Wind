import React, { useState, useEffect } from 'react';
import { Star, User } from 'lucide-react';
import { Link } from 'react-router-dom';
import { courseApi } from '../courses/services/courseApi';

const CoursesPage = () => {
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchCourses = async () => {
            try {
                const res = await courseApi.getAll({ per_page: 12 });
                // data trả về là paginate nên sẽ nằm trong res.data.data
                setCourses(res.data.data || []);
            } catch (err) {
                console.error("Lỗi khi tải khóa học:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchCourses();
    }, []);

    return (
        <div className="animate-fadeIn">
            {/* Hero */}
            <section className="bg-gray-100 py-16 relative overflow-hidden">
                <div className="absolute inset-0">
                    <img src="https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" className="w-full h-full object-cover opacity-20" alt="Workspace" />
                </div>
                <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
                    <button className="bg-white text-blue-900 px-8 py-4 rounded-full font-bold text-lg shadow-xl hover:shadow-2xl transition-all uppercase tracking-wide">
                        BẮT ĐẦU KHÓA HỌC CỦA BẠN
                    </button>
                </div>
            </section>

            {/* Highlight */}
            <section className="py-12 max-w-7xl mx-auto px-4">
                <h3 className="text-blue-600 font-semibold mb-2">Dành cho bạn</h3>
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden flex flex-col md:flex-row">
                    <div className="bg-slate-900 text-white p-6 md:w-1/4 flex flex-col justify-center">
                        <h4 className="font-bold mb-4">Lịch học Tháng hiện tại</h4>
                        <div className="grid grid-cols-7 gap-1 text-center text-xs">
                            <div className="text-gray-400">T2</div><div className="text-gray-400">T3</div><div className="text-gray-400">T4</div><div className="text-gray-400">T5</div><div className="text-gray-400">T6</div><div className="text-gray-400">T7</div><div className="text-gray-400">CN</div>
                            {[...Array(30)].map((_, i) => (
                                <div key={i} className={`p-1 ${i === 14 ? 'bg-blue-500 rounded-full text-white' : 'text-gray-300'}`}>{i + 1}</div>
                            ))}
                        </div>
                    </div>
                    <div className="p-8 md:w-2/4">
                        <h2 className="text-2xl font-bold text-gray-900 mb-4 uppercase">KHÓA HỌC KỸ NĂNG SỐ CƠ BẢN</h2>
                        <p className="text-gray-600 text-sm leading-relaxed mb-6">
                            Khóa học kỹ năng chuyển đổi số cơ bản cung cấp cho người học những kiến thức nền tảng về chuyển đổi số trong thời đại công nghệ...
                        </p>
                    </div>
                    <div className="md:w-1/4 relative min-h-[200px]">
                        <img src="https://images.unsplash.com/photo-1573164713988-8665fc963095?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" className="absolute inset-0 w-full h-full object-cover" alt="Students" />
                        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white px-6 py-4 rounded-lg shadow-lg text-center">
                            <div className="text-2xl font-bold text-blue-900">11k</div>
                            <div className="text-xs text-gray-500">Người đã tham gia</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Popular Courses */}
            <section className="py-12 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4">
                    <h2 className="text-3xl font-bold text-center text-blue-900 mb-12 uppercase">KHÓA HỌC PHỔ BIẾN</h2>
                    {loading ? (
                        <p className="text-center text-gray-500">Đang tải...</p>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {courses.length === 0 && <p className="col-span-3 text-center text-gray-500">Chưa có khóa học nào.</p>}
                            {courses.map((course) => (
                                <div key={course.id} className="bg-white rounded-xl shadow-md overflow-hidden flex flex-col hover:shadow-xl transition-shadow w-full">
                                    <div className="h-48 relative">
                                        <img src={course.thumbnail || 'https://via.placeholder.com/800x600?text=No+Image'} alt={course.title} className="w-full h-full object-cover" />
                                        <div className="absolute bottom-4 left-4 flex gap-2">
                                            <span className="bg-white text-blue-900 px-3 py-1 rounded-full text-xs font-bold shadow-sm">
                                                {parseFloat(course.price) === 0 ? 'FREE' : new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(course.price)}
                                            </span>
                                            <span className="bg-blue-900 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center shadow-sm">
                                                {course.views_count} <User size={12} className="ml-1" />
                                            </span>
                                        </div>
                                    </div>
                                    <div className="p-6 flex flex-col flex-grow">
                                        <div className="flex text-yellow-400 mb-3">
                                            {[...Array(5)].map((_, i) => (
                                                <Star key={i} size={14} fill={i < Math.floor(course.rating) ? 'currentColor' : 'none'} className={i < Math.floor(course.rating) ? '' : 'text-gray-300'} />
                                            ))}
                                        </div>
                                        <h3 className="font-bold text-lg mb-4 flex-grow text-gray-800 line-clamp-2">{course.title}</h3>
                                        <div className="flex items-center justify-between mt-auto">
                                            <div className="flex items-center">
                                                <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center mr-2">
                                                    <User size={16} className="text-blue-600" />
                                                </div>
                                                <div>
                                                    <div className="text-[10px] text-gray-400">Giảng viên</div>
                                                    <div className="text-xs font-bold">{course.instructor_name || 'Đang cập nhật'}</div>
                                                </div>
                                            </div>
                                            <Link to={`/courses/${course.id}/${course.slug}`} className="bg-blue-900 text-white px-4 py-2 rounded-full text-xs font-semibold hover:bg-blue-800 shrink-0 ml-2">
                                                CHI TIẾT
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </section>
        </div>
    );
};

export default CoursesPage;

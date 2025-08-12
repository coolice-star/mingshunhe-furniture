"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Sofa,
  Bed,
  ChefHat,
  Lamp,
  Star,
  Phone,
  Mail,
  MapPin,
  Award,
  Users,
  Clock,
  ArrowRight,
  Menu,
  Facebook,
  Instagram,
  Twitter,
  MessageCircle,
} from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-2">
              <Sofa className="h-8 w-8 text-amber-600" />
              <span className="text-2xl font-bold text-gray-900">名顺和家具</span>
            </div>

            <nav className="hidden md:flex items-center space-x-8">
              <a href="#home" className="text-gray-700 hover:text-amber-600 transition-colors">
                首页
              </a>
              <a href="#products" className="text-gray-700 hover:text-amber-600 transition-colors">
                产品展示
              </a>
              <a href="#about" className="text-gray-700 hover:text-amber-600 transition-colors">
                关于我们
              </a>
              <a href="#contact" className="text-gray-700 hover:text-amber-600 transition-colors">
                联系我们
              </a>
            </nav>

            <Button variant="outline" size="sm" className="md:hidden bg-transparent">
              <Menu className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="relative bg-gradient-to-br from-amber-50 to-orange-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <Badge className="bg-amber-100 text-amber-800 hover:bg-amber-100">
                  <Award className="h-3 w-3 mr-1" />
                  品质保证
                </Badge>
                <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 leading-tight">
                  打造您的
                  <span className="text-amber-600">理想家居</span>
                </h1>
                <p className="text-xl text-gray-600 leading-relaxed">
                  名顺和家具，专注高品质家具制造20年，为您提供舒适、美观、耐用的家居解决方案
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-amber-600 hover:bg-amber-700" onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}>
                  浏览产品
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
                <Button variant="outline" size="lg" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>
                  联系咨询
                </Button>
              </div>

              <div className="flex items-center space-x-8 pt-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-900">20+</div>
                  <div className="text-sm text-gray-600">年经验</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-900">5000+</div>
                  <div className="text-sm text-gray-600">满意客户</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-900">100+</div>
                  <div className="text-sm text-gray-600">产品系列</div>
                </div>
              </div>
            </div>

            <div className="relative">
              <img
                src="https://i04piccdn.sogoucdn.com/6cd933bdffa9d1f1"
                alt="现代客厅家具展示"
                className="rounded-2xl shadow-2xl w-full h-[600px] object-cover"
              />
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-lg">
                <div className="flex items-center space-x-3">
                  <div className="flex text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <span className="text-sm font-medium text-gray-900">4.9/5 客户评价</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">精选产品系列</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              从客厅到卧室，从餐厅到书房，我们为您的每一个空间提供完美的家具解决方案
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {[
              {
                icon: Sofa,
                title: "客厅家具",
                description: "沙发、茶几、电视柜",
                image: "https://i04piccdn.sogoucdn.com/766c63c4639e6d2b",
              },
              {
                icon: Bed,
                title: "卧室家具",
                description: "床、衣柜、梳妆台",
                image: "https://i01piccdn.sogoucdn.com/542fb3af4008dea0",
              },
              {
                icon: ChefHat,
                title: "餐厅家具",
                description: "餐桌、餐椅、餐边柜",
                image: "https://i03piccdn.sogoucdn.com/02be3f78e571fd71",
              },
              {
                icon: Lamp,
                title: "书房家具",
                description: "书桌、书柜、办公椅",
                image: "https://i02piccdn.sogoucdn.com/e85b01bcd29b9170",
              },
            ].map((category, index) => (
              <Card key={index} className="group hover:shadow-xl transition-all duration-300 cursor-pointer">
                <CardContent className="p-0">
                  <div className="relative overflow-hidden rounded-t-lg">
                    <img
                      src={category.image}
                      alt={category.title}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-4 left-4 bg-white/90 p-2 rounded-lg">
                      <category.icon className="h-6 w-6 text-amber-600" />
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">{category.title}</h3>
                    <p className="text-gray-600">{category.description}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: "北欧简约沙发",
                price: "¥3,999",
                image: "https://i02piccdn.sogoucdn.com/eb58836fec4c3beb",
              },
              {
                name: "实木餐桌椅组合",
                price: "¥2,599",
                image: "https://i03piccdn.sogoucdn.com/4e67e1068a9cf8c6",
              },
              {
                name: "现代简约床架",
                price: "¥1,899",
                image: "https://i02piccdn.sogoucdn.com/96e246151426b012",
              },
              {
                name: "多功能书桌",
                price: "¥1,299",
                image: "https://i04piccdn.sogoucdn.com/d8787e5391ee4a1d",
              },
              {
                name: "欧式衣柜",
                price: "¥4,599",
                image: "https://i03piccdn.sogoucdn.com/26fad2aa5697128b",
              },
              {
                name: "舒适单人椅",
                price: "¥899",
                image: "https://i02piccdn.sogoucdn.com/12aadedccfa803c5",
              },
            ].map((product, index) => (
              <Card key={index} className="group hover:shadow-lg transition-all duration-300">
                <CardContent className="p-0">
                  <div className="relative overflow-hidden rounded-t-lg">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <Badge className="absolute top-4 right-4 bg-amber-600 hover:bg-amber-600">热销</Badge>
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{product.name}</h3>
                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-bold text-amber-600">{product.price}</span>
                      <Button size="sm" variant="outline">
                        查看详情
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <h2 className="text-3xl lg:text-4xl font-bold text-gray-900">关于名顺和家具</h2>
                <p className="text-lg text-gray-600 leading-relaxed">
                  成立于2004年，名顺和家具始终坚持"品质第一，客户至上"的经营理念，专注于为客户提供高品质的家具产品和优质的服务体验。
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                {[
                  {
                    icon: Award,
                    title: "品质保证",
                    description: "严格的质量控制体系，确保每件产品都符合高标准",
                  },
                  {
                    icon: Users,
                    title: "专业团队",
                    description: "经验丰富的设计师和工匠团队，为您量身定制",
                  },
                  {
                    icon: Clock,
                    title: "及时交付",
                    description: "高效的生产流程，确保按时交付每一个订单",
                  },
                  {
                    icon: Star,
                    title: "售后服务",
                    description: "完善的售后服务体系，让您购买无忧",
                  },
                ].map((feature, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="bg-amber-100 p-2 rounded-lg">
                      <feature.icon className="h-6 w-6 text-amber-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">{feature.title}</h3>
                      <p className="text-sm text-gray-600">{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <img 
                src="https://i02piccdn.sogoucdn.com/a6b2b623bbf3bd51" 
                alt="家具制作工坊" 
                className="rounded-2xl shadow-xl w-full h-[500px] object-cover" 
              />
              <div className="absolute -top-6 -right-6 bg-white p-6 rounded-xl shadow-lg">
                <div className="text-center">
                  <div className="text-3xl font-bold text-amber-600">20</div>
                  <div className="text-sm text-gray-600">年专业经验</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">联系我们</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              欢迎来电咨询或到店体验，我们的专业团队将为您提供最优质的服务
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {[
              {
                icon: Phone,
                title: "联系电话",
                content: "13590237691",
                subtitle: "周一至周日 9:00-18:00",
              },
              {
                icon: Phone,
                title: "备用电话",
                content: "13823602631",
                subtitle: "周一至周日 9:00-18:00",
              },
              {
                icon: MessageCircle,
                title: "微信联系",
                content: "A13590237691",
                subtitle: "扫码添加微信咨询",
              },
              {
                icon: MapPin,
                title: "门店地址",
                content: "深圳市宝安区潭头路口广深公路45号",
                subtitle: "欢迎到店体验选购",
              },
            ].map((contact, index) => (
              <Card key={index} className="text-center p-6 hover:shadow-lg transition-shadow">
                <CardContent className="space-y-4">
                  <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto">
                    <contact.icon className="h-8 w-8 text-amber-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{contact.title}</h3>
                    <p className="text-base font-medium text-amber-600 mb-1">{contact.content}</p>
                    <p className="text-sm text-gray-600">{contact.subtitle}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <Card className="text-center p-6 hover:shadow-lg transition-shadow">
              <CardContent className="space-y-4">
                <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto">
                  <MessageCircle className="h-8 w-8 text-amber-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">备用微信</h3>
                  <p className="text-base font-medium text-amber-600 mb-1">a13823602631</p>
                  <p className="text-sm text-gray-600">扫码添加微信咨询</p>
                </div>
              </CardContent>
            </Card>
            
            <Card className="text-center p-6 hover:shadow-lg transition-shadow">
              <CardContent className="space-y-4">
                <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto">
                  <Mail className="h-8 w-8 text-amber-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">邮箱地址</h3>
                  <p className="text-base font-medium text-amber-600 mb-1">info@mingshunhe.com</p>
                  <p className="text-sm text-gray-600">我们会在24小时内回复</p>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="bg-gray-50 rounded-2xl p-8 text-center">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">预约免费设计咨询</h3>
            <p className="text-gray-600 mb-6">专业设计师为您提供一对一家居设计方案</p>
            <Button size="lg" className="bg-amber-600 hover:bg-amber-700" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>
              立即预约
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <Sofa className="h-8 w-8 text-amber-400" />
                <span className="text-2xl font-bold">名顺和家具</span>
              </div>
              <p className="text-gray-400">专注高品质家具制造20年，为您打造理想家居空间</p>
              <div className="flex space-x-4">
                <Facebook className="h-5 w-5 text-gray-400 hover:text-amber-400 cursor-pointer transition-colors" />
                <Instagram className="h-5 w-5 text-gray-400 hover:text-amber-400 cursor-pointer transition-colors" />
                <Twitter className="h-5 w-5 text-gray-400 hover:text-amber-400 cursor-pointer transition-colors" />
              </div>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4">产品系列</h4>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <a href="#" className="hover:text-amber-400 transition-colors">
                    客厅家具
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-amber-400 transition-colors">
                    卧室家具
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-amber-400 transition-colors">
                    餐厅家具
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-amber-400 transition-colors">
                    书房家具
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4">服务支持</h4>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <a href="#" className="hover:text-amber-400 transition-colors">
                    免费设计
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-amber-400 transition-colors">
                    送货安装
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-amber-400 transition-colors">
                    售后保修
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-amber-400 transition-colors">
                    客户服务
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4">联系信息</h4>
              <ul className="space-y-2 text-gray-400">
                <li>电话：13590237691</li>
                <li>备用：13823602631</li>
                <li>微信：A13590237691</li>
                <li>微信：a13823602631</li>
                <li>地址：深圳市宝安区潭头路口广深公路45号</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>&copy; 2024 名顺和家具. 保留所有权利.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

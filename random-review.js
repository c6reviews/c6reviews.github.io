const reviews = [
	'tng/tng-s1.html#e01','tng/tng-s1.html#e03','tng/tng-s1.html#e04','tng/tng-s1.html#e05','tng/tng-s1.html#e06','tng/tng-s1.html#e07','tng/tng-s1.html#e08','tng/tng-s1.html#e09','tng/tng-s1.html#e10','tng/tng-s1.html#e11','tng/tng-s1.html#e12','tng/tng-s1.html#e13','tng/tng-s1.html#e14','tng/tng-s1.html#e15','tng/tng-s1.html#e16','tng/tng-s1.html#e17','tng/tng-s1.html#e18','tng/tng-s1.html#e19','tng/tng-s1.html#e20','tng/tng-s1.html#e21','tng/tng-s1.html#e22','tng/tng-s1.html#e23','tng/tng-s1.html#e24','tng/tng-s1.html#e25',
	'tng/tng-s2.html#e01','tng/tng-s2.html#e02','tng/tng-s2.html#e03','tng/tng-s2.html#e04','tng/tng-s2.html#e05','tng/tng-s2.html#e06','tng/tng-s2.html#e07','tng/tng-s2.html#e08','tng/tng-s2.html#e09','tng/tng-s2.html#e10','tng/tng-s2.html#e11','tng/tng-s2.html#e12','tng/tng-s2.html#e13','tng/tng-s2.html#e14','tng/tng-s2.html#e15','tng/tng-s2.html#e16','tng/tng-s2.html#e17','tng/tng-s2.html#e18','tng/tng-s2.html#e19','tng/tng-s2.html#e20','tng/tng-s2.html#e21','tng/tng-s2.html#e22',
	'tng/tng-s3.html#e01','tng/tng-s3.html#e02','tng/tng-s3.html#e03','tng/tng-s3.html#e04','tng/tng-s3.html#e05','tng/tng-s3.html#e06','tng/tng-s3.html#e07','tng/tng-s3.html#e08','tng/tng-s3.html#e09','tng/tng-s3.html#e10','tng/tng-s3.html#e11','tng/tng-s3.html#e12','tng/tng-s3.html#e13','tng/tng-s3.html#e14','tng/tng-s3.html#e15','tng/tng-s3.html#e16','tng/tng-s3.html#e17','tng/tng-s3.html#e18','tng/tng-s3.html#e19','tng/tng-s3.html#e20','tng/tng-s3.html#e21','tng/tng-s3.html#e22','tng/tng-s3.html#e23','tng/tng-s3.html#e24','tng/tng-s3.html#e25','tng/tng-s3.html#e26',
	'tng/tng-s4.html#e01','tng/tng-s4.html#e02','tng/tng-s4.html#e03','tng/tng-s4.html#e04','tng/tng-s4.html#e05','tng/tng-s4.html#e06','tng/tng-s4.html#e07','tng/tng-s4.html#e08','tng/tng-s4.html#e09','tng/tng-s4.html#e10','tng/tng-s4.html#e11','tng/tng-s4.html#e12','tng/tng-s4.html#e13','tng/tng-s4.html#e14','tng/tng-s4.html#e15','tng/tng-s4.html#e16','tng/tng-s4.html#e17','tng/tng-s4.html#e18','tng/tng-s4.html#e19','tng/tng-s4.html#e20','tng/tng-s4.html#e21','tng/tng-s4.html#e22','tng/tng-s4.html#e23','tng/tng-s4.html#e24','tng/tng-s4.html#e25','tng/tng-s4.html#e26',
	'tng/tng-s5.html#e01','tng/tng-s5.html#e02','tng/tng-s5.html#e03','tng/tng-s5.html#e04','tng/tng-s5.html#e05','tng/tng-s5.html#e06','tng/tng-s5.html#e07','tng/tng-s5.html#e09','tng/tng-s5.html#e10','tng/tng-s5.html#e11','tng/tng-s5.html#e12','tng/tng-s5.html#e13','tng/tng-s5.html#e14','tng/tng-s5.html#e15','tng/tng-s5.html#e16','tng/tng-s5.html#e17','tng/tng-s5.html#e18','tng/tng-s5.html#e19','tng/tng-s5.html#e20','tng/tng-s5.html#e21','tng/tng-s5.html#e22','tng/tng-s5.html#e23','tng/tng-s5.html#e24','tng/tng-s5.html#e25','tng/tng-s5.html#e26',
	'tng/tng-s6.html#e01','tng/tng-s6.html#e02','tng/tng-s6.html#e03','tng/tng-s6.html#e04','tng/tng-s6.html#e05','tng/tng-s6.html#e06','tng/tng-s6.html#e07','tng/tng-s6.html#e08','tng/tng-s6.html#e09','tng/tng-s6.html#e10','tng/tng-s6.html#e12','tng/tng-s6.html#e13','tng/tng-s6.html#e14','tng/tng-s6.html#e15','tng/tng-s6.html#e16','tng/tng-s6.html#e18','tng/tng-s6.html#e19','tng/tng-s6.html#e20','tng/tng-s6.html#e21','tng/tng-s6.html#e22','tng/tng-s6.html#e23','tng/tng-s6.html#e24','tng/tng-s6.html#e25','tng/tng-s6.html#e26',
	'tng/tng-s7.html#e01','tng/tng-s7.html#e02','tng/tng-s7.html#e03','tng/tng-s7.html#e04','tng/tng-s7.html#e06','tng/tng-s7.html#e07','tng/tng-s7.html#e08','tng/tng-s7.html#e09','tng/tng-s7.html#e10','tng/tng-s7.html#e11','tng/tng-s7.html#e12','tng/tng-s7.html#e13','tng/tng-s7.html#e14','tng/tng-s7.html#e15','tng/tng-s7.html#e16','tng/tng-s7.html#e17','tng/tng-s7.html#e18','tng/tng-s7.html#e19','tng/tng-s7.html#e20','tng/tng-s7.html#e21','tng/tng-s7.html#e22','tng/tng-s7.html#e23','tng/tng-s7.html#e24','tng/tng-s7.html#e25',
	'ds9/ds9-s1.html#e01','ds9/ds9-s1.html#e03','ds9/ds9-s1.html#e04','ds9/ds9-s1.html#e05','ds9/ds9-s1.html#e06','ds9/ds9-s1.html#e07','ds9/ds9-s1.html#e08','ds9/ds9-s1.html#e09','ds9/ds9-s1.html#e10','ds9/ds9-s1.html#e11','ds9/ds9-s1.html#e12','ds9/ds9-s1.html#e13','ds9/ds9-s1.html#e14','ds9/ds9-s1.html#e15','ds9/ds9-s1.html#e16','ds9/ds9-s1.html#e17','ds9/ds9-s1.html#e18','ds9/ds9-s1.html#e19','ds9/ds9-s1.html#e20',
	'ds9/ds9-s2.html#e01','ds9/ds9-s2.html#e02','ds9/ds9-s2.html#e03','ds9/ds9-s2.html#e04','ds9/ds9-s2.html#e05','ds9/ds9-s2.html#e06','ds9/ds9-s2.html#e07','ds9/ds9-s2.html#e08','ds9/ds9-s2.html#e09','ds9/ds9-s2.html#e10','ds9/ds9-s2.html#e11','ds9/ds9-s2.html#e12','ds9/ds9-s2.html#e13','ds9/ds9-s2.html#e14','ds9/ds9-s2.html#e15','ds9/ds9-s2.html#e16','ds9/ds9-s2.html#e17','ds9/ds9-s2.html#e18','ds9/ds9-s2.html#e19','ds9/ds9-s2.html#e20','ds9/ds9-s2.html#e22','ds9/ds9-s2.html#e23','ds9/ds9-s2.html#e24','ds9/ds9-s2.html#e25','ds9/ds9-s2.html#e26',
	'ds9/ds9-s3.html#e01','ds9/ds9-s3.html#e03','ds9/ds9-s3.html#e04','ds9/ds9-s3.html#e05','ds9/ds9-s3.html#e06','ds9/ds9-s3.html#e07','ds9/ds9-s3.html#e08','ds9/ds9-s3.html#e09','ds9/ds9-s3.html#e10','ds9/ds9-s3.html#e11','ds9/ds9-s3.html#e13','ds9/ds9-s3.html#e14','ds9/ds9-s3.html#e15','ds9/ds9-s3.html#e16','ds9/ds9-s3.html#e17','ds9/ds9-s3.html#e18','ds9/ds9-s3.html#e19','ds9/ds9-s3.html#e20','ds9/ds9-s3.html#e21','ds9/ds9-s3.html#e22','ds9/ds9-s3.html#e23','ds9/ds9-s3.html#e24','ds9/ds9-s3.html#e25','ds9/ds9-s3.html#e26',
	'ds9/ds9-s4.html#e01','ds9/ds9-s4.html#e03','ds9/ds9-s4.html#e04','ds9/ds9-s4.html#e05','ds9/ds9-s4.html#e06','ds9/ds9-s4.html#e07','ds9/ds9-s4.html#e08','ds9/ds9-s4.html#e09','ds9/ds9-s4.html#e10','ds9/ds9-s4.html#e11','ds9/ds9-s4.html#e12','ds9/ds9-s4.html#e13','ds9/ds9-s4.html#e14','ds9/ds9-s4.html#e15','ds9/ds9-s4.html#e16','ds9/ds9-s4.html#e17','ds9/ds9-s4.html#e18','ds9/ds9-s4.html#e19','ds9/ds9-s4.html#e20','ds9/ds9-s4.html#e21','ds9/ds9-s4.html#e22','ds9/ds9-s4.html#e23','ds9/ds9-s4.html#e24','ds9/ds9-s4.html#e25','ds9/ds9-s4.html#e26',
	'ds9/ds9-s5.html#e01','ds9/ds9-s5.html#e02','ds9/ds9-s5.html#e03','ds9/ds9-s5.html#e04','ds9/ds9-s5.html#e05','ds9/ds9-s5.html#e06','ds9/ds9-s5.html#e07','ds9/ds9-s5.html#e08','ds9/ds9-s5.html#e09','ds9/ds9-s5.html#e10','ds9/ds9-s5.html#e11','ds9/ds9-s5.html#e12','ds9/ds9-s5.html#e13','ds9/ds9-s5.html#e14','ds9/ds9-s5.html#e15','ds9/ds9-s5.html#e16','ds9/ds9-s5.html#e17','ds9/ds9-s5.html#e18','ds9/ds9-s5.html#e19','ds9/ds9-s5.html#e20','ds9/ds9-s5.html#e21','ds9/ds9-s5.html#e22','ds9/ds9-s5.html#e23','ds9/ds9-s5.html#e24','ds9/ds9-s5.html#e25','ds9/ds9-s5.html#e26',
	'ds9/ds9-s6.html#e01','ds9/ds9-s6.html#e02','ds9/ds9-s6.html#e03','ds9/ds9-s6.html#e04','ds9/ds9-s6.html#e05','ds9/ds9-s6.html#e06','ds9/ds9-s6.html#e07','ds9/ds9-s6.html#e08','ds9/ds9-s6.html#e09','ds9/ds9-s6.html#e10','ds9/ds9-s6.html#e11','ds9/ds9-s6.html#e12','ds9/ds9-s6.html#e13','ds9/ds9-s6.html#e14','ds9/ds9-s6.html#e15','ds9/ds9-s6.html#e16','ds9/ds9-s6.html#e17','ds9/ds9-s6.html#e18','ds9/ds9-s6.html#e19','ds9/ds9-s6.html#e20','ds9/ds9-s6.html#e21','ds9/ds9-s6.html#e22','ds9/ds9-s6.html#e23','ds9/ds9-s6.html#e24','ds9/ds9-s6.html#e25','ds9/ds9-s6.html#e26',
	'ds9/ds9-s7.html#e01','ds9/ds9-s7.html#e02','ds9/ds9-s7.html#e03','ds9/ds9-s7.html#e04','ds9/ds9-s7.html#e05','ds9/ds9-s7.html#e06','ds9/ds9-s7.html#e07','ds9/ds9-s7.html#e08','ds9/ds9-s7.html#e09','ds9/ds9-s7.html#e10','ds9/ds9-s7.html#e11','ds9/ds9-s7.html#e12','ds9/ds9-s7.html#e13','ds9/ds9-s7.html#e14','ds9/ds9-s7.html#e15','ds9/ds9-s7.html#e16','ds9/ds9-s7.html#e17','ds9/ds9-s7.html#e18','ds9/ds9-s7.html#e19','ds9/ds9-s7.html#e20','ds9/ds9-s7.html#e21','ds9/ds9-s7.html#e22','ds9/ds9-s7.html#e23','ds9/ds9-s7.html#e24','ds9/ds9-s7.html#e25',
	'voy/voy-s1.html#e01','voy/voy-s1.html#e03','voy/voy-s1.html#e04','voy/voy-s1.html#e05','voy/voy-s1.html#e06','voy/voy-s1.html#e07','voy/voy-s1.html#e08','voy/voy-s1.html#e09','voy/voy-s1.html#e10','voy/voy-s1.html#e11','voy/voy-s1.html#e12','voy/voy-s1.html#e13','voy/voy-s1.html#e14','voy/voy-s1.html#e15','voy/voy-s1.html#e16',
	'voy/voy-s2.html#e01','voy/voy-s2.html#e02','voy/voy-s2.html#e03','voy/voy-s2.html#e04','voy/voy-s2.html#e05','voy/voy-s2.html#e06','voy/voy-s2.html#e07','voy/voy-s2.html#e08','voy/voy-s2.html#e09','voy/voy-s2.html#e10','voy/voy-s2.html#e11','voy/voy-s2.html#e12','voy/voy-s2.html#e13','voy/voy-s2.html#e14','voy/voy-s2.html#e15','voy/voy-s2.html#e16','voy/voy-s2.html#e17','voy/voy-s2.html#e18','voy/voy-s2.html#e19','voy/voy-s2.html#e20','voy/voy-s2.html#e21','voy/voy-s2.html#e22','voy/voy-s2.html#e23','voy/voy-s2.html#e24','voy/voy-s2.html#e25','voy/voy-s2.html#e26',
	'voy/voy-s3.html#e01','voy/voy-s3.html#e02','voy/voy-s3.html#e03','voy/voy-s3.html#e04','voy/voy-s3.html#e05','voy/voy-s3.html#e06','voy/voy-s3.html#e07','voy/voy-s3.html#e08','voy/voy-s3.html#e10','voy/voy-s3.html#e11','voy/voy-s3.html#e12','voy/voy-s3.html#e13','voy/voy-s3.html#e14','voy/voy-s3.html#e15','voy/voy-s3.html#e16','voy/voy-s3.html#e17','voy/voy-s3.html#e18','voy/voy-s3.html#e19','voy/voy-s3.html#e20','voy/voy-s3.html#e21','voy/voy-s3.html#e22','voy/voy-s3.html#e23','voy/voy-s3.html#e24','voy/voy-s3.html#e25','voy/voy-s3.html#e26',
	'voy/voy-s4.html#e01','voy/voy-s4.html#e02','voy/voy-s4.html#e03','voy/voy-s4.html#e04','voy/voy-s4.html#e05','voy/voy-s4.html#e06','voy/voy-s4.html#e07','voy/voy-s4.html#e08','voy/voy-s4.html#e10','voy/voy-s4.html#e11','voy/voy-s4.html#e12','voy/voy-s4.html#e13','voy/voy-s4.html#e14','voy/voy-s4.html#e15','voy/voy-s4.html#e16','voy/voy-s4.html#e17','voy/voy-s4.html#e18','voy/voy-s4.html#e20','voy/voy-s4.html#e21','voy/voy-s4.html#e22','voy/voy-s4.html#e23','voy/voy-s4.html#e24','voy/voy-s4.html#e25','voy/voy-s4.html#e26',
	'voy/voy-s5.html#e01','voy/voy-s5.html#e02','voy/voy-s5.html#e03','voy/voy-s5.html#e04','voy/voy-s5.html#e05','voy/voy-s5.html#e06','voy/voy-s5.html#e07','voy/voy-s5.html#e08','voy/voy-s5.html#e09','voy/voy-s5.html#e10','voy/voy-s5.html#e11','voy/voy-s5.html#e12','voy/voy-s5.html#e13','voy/voy-s5.html#e14','voy/voy-s5.html#e15','voy/voy-s5.html#e17','voy/voy-s5.html#e18','voy/voy-s5.html#e19','voy/voy-s5.html#e20','voy/voy-s5.html#e21','voy/voy-s5.html#e22','voy/voy-s5.html#e23','voy/voy-s5.html#e24','voy/voy-s5.html#e25','voy/voy-s5.html#e26',
	'voy/voy-s6.html#e01','voy/voy-s6.html#e02','voy/voy-s6.html#e03','voy/voy-s6.html#e04','voy/voy-s6.html#e05','voy/voy-s6.html#e06','voy/voy-s6.html#e07','voy/voy-s6.html#e08','voy/voy-s6.html#e09','voy/voy-s6.html#e10','voy/voy-s6.html#e11','voy/voy-s6.html#e12','voy/voy-s6.html#e13','voy/voy-s6.html#e14','voy/voy-s6.html#e15','voy/voy-s6.html#e16','voy/voy-s6.html#e17','voy/voy-s6.html#e18','voy/voy-s6.html#e19','voy/voy-s6.html#e20','voy/voy-s6.html#e21','voy/voy-s6.html#e22','voy/voy-s6.html#e23','voy/voy-s6.html#e24','voy/voy-s6.html#e25','voy/voy-s6.html#e26',
	'voy/voy-s7.html#e01','voy/voy-s7.html#e02','voy/voy-s7.html#e03','voy/voy-s7.html#e04','voy/voy-s7.html#e05','voy/voy-s7.html#e06','voy/voy-s7.html#e07','voy/voy-s7.html#e08','voy/voy-s7.html#e09','voy/voy-s7.html#e11','voy/voy-s7.html#e12','voy/voy-s7.html#e13','voy/voy-s7.html#e14','voy/voy-s7.html#e15','voy/voy-s7.html#e16','voy/voy-s7.html#e18','voy/voy-s7.html#e19','voy/voy-s7.html#e20','voy/voy-s7.html#e21','voy/voy-s7.html#e22','voy/voy-s7.html#e23','voy/voy-s7.html#e24','voy/voy-s7.html#e25',
	'pro/pro-s1.html#e01','pro/pro-s1.html#e03','pro/pro-s1.html#e04','pro/pro-s1.html#e05','pro/pro-s1.html#e06','pro/pro-s1.html#e07','pro/pro-s1.html#e08','pro/pro-s1.html#e09','pro/pro-s1.html#e10','pro/pro-s1.html#e11','pro/pro-s1.html#e12','pro/pro-s1.html#e13','pro/pro-s1.html#e14','pro/pro-s1.html#e15','pro/pro-s1.html#e16','pro/pro-s1.html#e17','pro/pro-s1.html#e18','pro/pro-s1.html#e19','pro/pro-s1.html#e20',
	'pro/pro-s2.html#e01','pro/pro-s2.html#e02','pro/pro-s2.html#e03','pro/pro-s2.html#e04','pro/pro-s2.html#e05','pro/pro-s2.html#e06','pro/pro-s2.html#e07','pro/pro-s2.html#e08','pro/pro-s2.html#e09','pro/pro-s2.html#e10','pro/pro-s2.html#e11','pro/pro-s2.html#e12','pro/pro-s2.html#e13','pro/pro-s2.html#e14','pro/pro-s2.html#e15','pro/pro-s2.html#e16','pro/pro-s2.html#e17','pro/pro-s2.html#e18','pro/pro-s2.html#e19','pro/pro-s2.html#e20',
	'pic/pic-s1.html#e01','pic/pic-s1.html#e02','pic/pic-s1.html#e03','pic/pic-s1.html#e04','pic/pic-s1.html#e05','pic/pic-s1.html#e06','pic/pic-s1.html#e07','pic/pic-s1.html#e08','pic/pic-s1.html#e09','pic/pic-s1.html#e10',
	'pic/pic-s2.html#e01','pic/pic-s2.html#e02','pic/pic-s2.html#e03','pic/pic-s2.html#e04','pic/pic-s2.html#e05','pic/pic-s2.html#e06','pic/pic-s2.html#e07','pic/pic-s2.html#e08','pic/pic-s2.html#e09','pic/pic-s2.html#e10',
	'pic/pic-s3.html#e01','pic/pic-s3.html#e02','pic/pic-s3.html#e03','pic/pic-s3.html#e04','pic/pic-s3.html#e05','pic/pic-s3.html#e06','pic/pic-s3.html#e07','pic/pic-s3.html#e08','pic/pic-s3.html#e09',
	'low/low-s1.html#e01','low/low-s1.html#e02','low/low-s1.html#e03','low/low-s1.html#e04','low/low-s1.html#e05','low/low-s1.html#e06','low/low-s1.html#e07','low/low-s1.html#e08','low/low-s1.html#e09','low/low-s1.html#e10',
	'low/low-s2.html#e01','low/low-s2.html#e02','low/low-s2.html#e03','low/low-s2.html#e04','low/low-s2.html#e05','low/low-s2.html#e06','low/low-s2.html#e07','low/low-s2.html#e08','low/low-s2.html#e09','low/low-s2.html#e10',
	'low/low-s3.html#e01','low/low-s3.html#e02','low/low-s3.html#e03','low/low-s3.html#e04','low/low-s3.html#e05','low/low-s3.html#e06','low/low-s3.html#e07','low/low-s3.html#e08','low/low-s3.html#e09','low/low-s3.html#e10',
	'low/low-s4.html#e01','low/low-s4.html#e02','low/low-s4.html#e03','low/low-s4.html#e04','low/low-s4.html#e05','low/low-s4.html#e06','low/low-s4.html#e07','low/low-s4.html#e08','low/low-s4.html#e09','low/low-s4.html#e10',
	'low/low-s5.html#e01','low/low-s5.html#e02','low/low-s5.html#e03','low/low-s5.html#e04','low/low-s5.html#e05','low/low-s5.html#e06','low/low-s5.html#e07','low/low-s5.html#e08','low/low-s5.html#e09','low/low-s5.html#e10',
	'dis/dis-s1.html#e01','dis/dis-s1.html#e02','dis/dis-s1.html#e03','dis/dis-s1.html#e04','dis/dis-s1.html#e05','dis/dis-s1.html#e06','dis/dis-s1.html#e07','dis/dis-s1.html#e08','dis/dis-s1.html#e09','dis/dis-s1.html#e10','dis/dis-s1.html#e11','dis/dis-s1.html#e12','dis/dis-s1.html#e13','dis/dis-s1.html#e14','dis/dis-s1.html#e15',
	'dis/dis-s2.html#e01','dis/dis-s2.html#e02','dis/dis-s2.html#e03','dis/dis-s2.html#e04','dis/dis-s2.html#e05','dis/dis-s2.html#e06','dis/dis-s2.html#e07','dis/dis-s2.html#e08','dis/dis-s2.html#e09','dis/dis-s2.html#e10','dis/dis-s2.html#e11','dis/dis-s2.html#e12','dis/dis-s2.html#e13','dis/dis-s2.html#e14',
	'dis/dis-s3.html#e01','dis/dis-s3.html#e02','dis/dis-s3.html#e03','dis/dis-s3.html#e04','dis/dis-s3.html#e05','dis/dis-s3.html#e06','dis/dis-s3.html#e07','dis/dis-s3.html#e08','dis/dis-s3.html#e09','dis/dis-s3.html#e10','dis/dis-s3.html#e11','dis/dis-s3.html#e12','dis/dis-s3.html#e13',
	'dis/dis-s4.html#e01','dis/dis-s4.html#e02','dis/dis-s4.html#e03','dis/dis-s4.html#e04','dis/dis-s4.html#e05','dis/dis-s4.html#e06','dis/dis-s4.html#e07','dis/dis-s4.html#e08','dis/dis-s4.html#e09','dis/dis-s4.html#e10','dis/dis-s4.html#e11','dis/dis-s4.html#e12','dis/dis-s4.html#e13',
	'dis/dis-s5.html#e01','dis/dis-s5.html#e02','dis/dis-s5.html#e03','dis/dis-s5.html#e04','dis/dis-s5.html#e05','dis/dis-s5.html#e06','dis/dis-s5.html#e07','dis/dis-s5.html#e08','dis/dis-s5.html#e09','dis/dis-s5.html#e10',
	'dis/sho-s1.html#e01','dis/sho-s1.html#e02','dis/sho-s1.html#e03','dis/sho-s1.html#e04',
	'dis/sho-s2.html#e01','dis/sho-s2.html#e02','dis/sho-s2.html#e03','dis/sho-s2.html#e04','dis/sho-s2.html#e05','dis/sho-s2.html#e06'
];
// PIC 3x10 HAS BEEN OMITTED FROM THE ABOVE LIST BECAUSE THE EPISODE PHOTO IS A MAJOR SPOILER

// const reviews = ['dis/dis-s5.html#e10'];   //<------ FOR TESTING

var reviewPool = [...reviews];

async function getReviewElement(url, elementId) {
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const htmlText = await response.text();
        const parser = new DOMParser();
        const doc = parser.parseFromString(htmlText, 'text/html');
		const element = doc.getElementById(elementId);
		
		if (!url.startsWith('http')){
			var subFolder = url.substring(0,(url.indexOf('/')));
			var page = url.substring((url.lastIndexOf('/')+1),url.length);
		} else {
			var temp = url.substring(22,url.length);
			var subFolder = temp.substring(0,(temp.indexOf('/')));
			var page = temp.substring((temp.indexOf('/')+1),temp.length);
		}
		
		if (subFolder != 'films') {
			var series = page.substring(0,3).toUpperCase();
		}
		
		const reviewURL = url + "#" + elementId;
		const imageURL = subFolder + "/" + element.querySelector('.episodeCardBG').getAttribute('src');
		const imageALT = element.querySelector('.episodeCardBG').getAttribute('alt');
		
		var epNumber = element.querySelector('.seasonEpisodeNumberBox').innerText;
		if (epNumber.includes('Feature-Length')) {epNumber = epNumber.split(/\s/)[0]}
		
		var title = element.querySelector('.titleBox').innerHTML;
		if (title.includes('Disambiguation')||title.includes('TTScontrols')) {title = title.substring(0,(title.indexOf('<')))}
		
		let myScore;
		if (series == "DIS") {
			myScore = element.querySelector('.ratingNumber').outerHTML;
		} else {			
			myScore = element.querySelector('[class^="stars"]').outerHTML;
		}
		
		var rmIcon = "";
		var rmText = "";
		if (!!element.querySelector('.watchRecommendationBox')){
			const rmBox = element.querySelector('.watchRecommendationBox');
			rmIcon = rmBox.querySelector('.x-large').innerText.split(/\s/)[0];
			if (rmIcon == "-") {rmIcon = ""}
			rmText = rmBox.querySelector('.large').innerText.replace("Bare Minimum","");
			if (rmText == "-") {rmText = ""}
		}
		
		const score = element.querySelector('.xx-large').innerText;
		
        return [reviewURL, imageURL, imageALT, series, epNumber, title, myScore, rmIcon, rmText, score];
    } catch (error) {
        console.error('Error fetching or parsing page:', url, elementId, error);
        return null;
    }
}
function getScoreColor(score) {
	switch (Array.from(score)[0]) {
				case "0":
					return '#F8393B';
					break;
				case "1":
					if (Array.from(score)[1] == "0") {
						return '#03BE4B';
					} else {
						return '#F95350';
					}
					break;
				case "2":
					return '#FA6D55';
					break;
				case "3":
					return '#FC975A';
					break;
				case "4":
					return '#FDC16F';
					break;
				case "5":
					return '#FFEB74';
					break;
				case "6":
					return '#C0E373';
					break;
				case "7":
					return '#91DA71';
					break;
				case "8":
					return '#72D06F';
					break;
				case "9":
					return '#43C75D';
					break;
			}
}

function generateRandomReview() {
	// Select random Review
	var randomNo = Math.floor(Math.random() * reviewPool.length);
	var randomReview = reviewPool[randomNo];
	if (reviewPool.length > 1) {
		reviewPool.splice(randomNo, 1);
	} else {
		reviewPool = [...reviews];
	}
	
	var selectedPage = randomReview.substring(0,randomReview.indexOf('#'));
	var selectedReview = randomReview.substring(randomReview.indexOf('#')+1,randomReview.length);
	getReviewElement(selectedPage , selectedReview).then(([reviewURL, imageURL, imageALT, series, epNumber, title, myScore, rmIcon, rmText, score]) => {

		// ----------------------- RESIZE WIDESCREEN IMAGES TO FIT THIS BOX BETTER -----------------------
		if(series == "PRO" || series == "PIC" || series == "DIS"){
			document.getElementById('randomReviewImage').innerHTML = `<a href="` + reviewURL + `"><img src="` + imageURL + `" alt="` + imageALT + `" style="width:350px;margin-left:-50px;"></a>`;
		} else {
			document.getElementById('randomReviewImage').innerHTML = `<a href="` + reviewURL + `"><img src="` + imageURL + `" alt="` + imageALT + `"></a>`;
		}
		// -----------------------
		
		
		// SET EPISODE NUMBER
			document.getElementById('randomReviewEpisodeID').innerHTML = series + " " + epNumber;
			
		// SET EPISODE TITLE
			document.getElementById('randomReviewTitle').innerHTML = "<a style='white-space:wrap;' href='" + reviewURL + "'>" + title.replace(/ \(parts i and ii\)/gi,'') + "</a>";
		
		
		// SET MY RATING
			var scoreColor = "#D0D0D0";
			if (series == "DIS") {
				const doc = new DOMParser().parseFromString(myScore, 'text/html');
				const text = doc.body.textContent.trim();
				scoreColor = getScoreColor(text);
			}

			document.getElementById('randomReviewMyScore').innerHTML = "MY SCORE: " + myScore.replaceAll('<td','<div').replaceAll('/td','/div').replaceAll('<span class="showAward">','<br><span class="showAward" style="font-size:medium">').replaceAll('<span class="award">','<br><span class="award" style="font-size:medium">').replaceAll('<span class="personalFavorite">','<br><span class="personalFavorite" style="color:#FF86AD">').replaceAll('<span class="penaltyFlag">','<br><span class="penaltyFlag">').replaceAll('<span class="redFlag">','<br><span class="redFlag">').replaceAll('<span class="large">','<span class="small">').replaceAll('class="ratingNumber"','class="ratingNumber" style="color:' + scoreColor + '"').replace('(<span style="color:#FDC16FBF;font-weight:bold">4</span> for the season finale, <span style="color:#FC975ABF;font-weight:bold">3</span> for the series finale)','');
		
			// ONE EXCEPTION FOR A SPECIFIC EPISODE
				if (randomReview == "pic/pic-s3.html#e07") {
					document.getElementById('randomReviewMyScore').innerHTML += '<br><span class="personalFavorite" style="color:#FF86AD">♥&#xFE0E; <span class="large">Personal Favorite</span></span>';
				}
		// -------
		
		// SET REVIEW ICON
			rmIcon = rmIcon.replace("🕶","<span style='color:#66FF66;'>🕶</span>").replace("✖","<span style='color: #FF6666'>✖</span>");
			document.getElementById('randomReviewRecommendation').innerHTML = rmIcon + " " + rmText;
		
			
		scoreColor = "#D0D0D0";
		scoreColor = getScoreColor(score);
		document.getElementById('randomReviewScore').innerHTML = "FINAL SCORE: <span style='color:" + scoreColor + "'>" + score + "</span>";
		
	});
}

generateRandomReview();
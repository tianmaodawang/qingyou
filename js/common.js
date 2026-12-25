// JavaScript Document 
$(function(){
	creatpop()
	//头部导航
	$('.mainnav li').mainnav();
	
	//滚动祝福
	var marry = $('.marry'), marryul = marry.find('ul'), fisrtli = $('.marry ul').find('li').first(),marryliwid = fisrtli.width(),i = 0;
		function scro(){
			marryliwid = fisrtli.outerWidth()
			i++;
			marryul.animate({"left":-i+"px"},10,function(){
				if(i>=marryliwid){
					marryul.find("li:first").appendTo(marryul);
					marryul.css({"left":"0"});
					i=0;
				}
			})		
		};
		var t = setInterval(scro,20);

	$('.btn_wish').on('click',function(){
		$('.pop_wish').show();	
	})		
	
	$('.close').on('click',function(){
		$(this).parents('.pop').hide();
	})
	
	
	//back to top
	$('.btn_btt').on('click',function(){
		$('body,html').animate({'scrollTop':0},500,function(){
				
		})	
	})
	//honor
	$('.btn_honor').hover(function(){
		$('.honorcon').show(0);
	},function(){
		$('.honorcon').hide(0);	
	});
	
	//侧边栏
	$('.qrcode .nav').find('a').on('click',function(){
		var index = $(this).index();
		$(this).addClass('cur').siblings('a').removeClass('cur');
		$(this).parents('.nav').siblings('.picwrap').find('.pic').eq(index).show().siblings('.pic').hide();
	});
	
	//合作媒体
	$('.mediawrap .list').on('click',function(){
		var hei = $(this).siblings('.linkwrap').find('a').length*36;
		if($(this).siblings('.linkwrap').css('display')=='none'){
			$(this).siblings('.linkwrap').show().animate({'height':hei});	
		}else{
			$(this).siblings('.linkwrap').animate({'height':0},function(){$(this).hide()});		
		}
	});
	
	if($(window).scrollTop()<300){$('.honor').css('top',522);}else{$('.honor').css('top',200);}
	$(window).on('scroll',function(){
		if($(window).scrollTop()<300){
			$('.honor').css('top',522);	
		}else{
			$('.honor').css('top',200);		
		}
	})
	
	//道具
	var actlength = 11,
		actul = $('.daojuwrap ul'),
		datewid = $('.daojuwrap').find('li').width(),
		index = 0,
		left = 0;
	actul.css({'width':11*parseInt(datewid),'left':0});
		
	$('body').on('click','.al',function(){
		if(index > 0){
			index--
			actul.stop().animate({
				'left':-parseInt(datewid)*index
			},300)
		}
	});
	$('body').on('click','.ar',function(){
		if(index < actlength-1){
			index++
			actul.stop().animate({
				'left':-parseInt(datewid)*index
			},300)
		}
	});


	//新手礼包
	$('.sidebar').on('click','.freshgift',function(){
		var cover = $(".pop_newbag").gCover({});
		actlength = $('.daojuwrap').find('li').length,actul = $('.daojuwrap ul'),datewid = $('.daojuwrap').find('li').width();
		cover.show($(".pop_newbag"));
	});
	$('.close').on('click',function(){
		$('.pop_newbag,.overlay').hide();	
	});
	
	
	//游戏视频
	/*var filesrc = [],video = [],vcover = [];
	$('.va').each(function(index, element) {
        filesrc[index] = $(this).attr('data-url');
		video[index] = $("#gplayer0"+(index+1)).gplayer({file:filesrc[index],width:'800',height:'420'});
		vcover[index] =  $(".pop_video0"+(index+1)).gCover({videoVar:video[index]});
    });
	$(".big .va").on('click',function(){
		video[0].play();
		vcover[0].show($(".pop_video01"));
	});
	$(".small").eq(0).find('.va').on('click',function(){
		video[1].play();
		vcover[1].show($(".pop_video02"));
	});
	$(".small").eq(1).find('.va').on('click',function(){
		video[2].play();
		vcover[2].show($(".pop_video03"));
	});		*/
	
	
	
	
})




function creatpop(){
	var overlay = $('<div></div>').attr({'class':'overlay'}).css({'display':'none'}).appendTo('body');
	var freshwrap = $('<div></div>').attr({'class':'pop_newbag'}).css({'display':'none'}).html('<a href="javascript:;" class="close"></a><div class="sa"><span class="la">领取成功！</span><br><p class="lb">您已成功领取<i class="fyel f20">专属新手礼包</i><br>价值<i class="fyel f36">388</i>元<br>入驻人气服送<i class="fyel">全套15星</i>装备</p></div><div class="daojuwrap"><ul style="width: 2387px; left: 0px;"><li class="wq01"></li><li  class="wq02"></li><li  class="wq03"></li><li class="wq04"></li><li class="wq05"></li><li class="wq06"></li><li class="wq07"></li><li class="wq08"></li><li class="wq09"></li><li class="wq10"></li><li class="wq11"></li></ul><a href="javascript:;" class="arrow al"></a><a href="javascript:;" class="arrow ar"></a></div><div class="poptip"><span class="t">温馨提示：</span><p>· 专属新手卡仅限1级角色可使用，不限制服务器；<br>· 新手卡内物品包含装备，银卡等使用道具，  为分批发放；<br>· 每隔固定几分钟后即可获得其中一部分；<br>· 每个角色仅能获得1次，不可重复获得；</p>').appendTo('body');
	var pop_video01 = $('<div></div>').attr({'class':'pop_video01 pop_video'}).css({'display':'none'}).html('<a class="close_btn close" href="javascript:;"></a><div class="gplayer" id="gplayer01"></div>').appendTo('body');
	var pop_video02 = $('<div></div>').attr({'class':'pop_video02 pop_video'}).css({'display':'none'}).html('<a class="close_btn close" href="javascript:;"></a><div class="gplayer" id="gplayer02"></div>').appendTo('body');
	var pop_video03 = $('<div></div>').attr({'class':'pop_video03 pop_video'}).css({'display':'none'}).html('<a class="close_btn close" href="javascript:;"></a><div class="gplayer" id="gplayer03"></div>').appendTo('body');
}


/*---------------------注册成功---------------------------------*/
function regsuccess(userId,num){
	var freshwrap = $('<div></div>').attr({'class':'com_ui_dialog regissuccdg','id':'regissuccdg'}).css({'display':'block'}).html('<div class="giftheader">'
        +'<h2 class="gifth_v1_title">注册成功</h2>'
		+'</div>'
		+' <div class="gftclose close">'
		+'</div>'
		+'<div class="con">'
			+'<div class="user">'
				+'您的巨人通行证是：'+userId
				+'<span id="account"></span>'
				+'<br /><br />您是今日第<em class="num">'+num+'</em>位成功注册的用户，<em class="num">60</em>分钟内登录游戏即可自动获得专属新手礼包'
			+'</div>'
			+'<a class="btn gourl" href="http://zt.ztgame.com/download.shtml" target="_blank">立即下载</a>'
		+'</div>').appendTo('body');
	
	var cover = $("#regissuccdg").gCover({});
	cover.show($("#regissuccdg"));
}
var t = {};
function countdown(obj,time){
	clearInterval(t);
	var i = 0;
	t = setInterval(function(){if(i<100){i++;obj.css({'width':i+'%'});}else{clearInterval();}},time/100);	
}

(function($){
	//mainnav
	$.fn.mainnav = function(options){
		var opts = $.extend({},$.fn.mainnav.defaults,options);
		return this.hover(function(){
			var t = $(this);
			var thei = opts.th[t.index()]
			t.find('.detail_list').stop().animate({'height':thei},300)
		},function(){
			var t = $(this);
			t.find('.detail_list').stop().animate({'height':0},50)	
		})
	};
	$.fn.mainnav.defaults = {
		th:[0,216,114,74,154,154,184,114]
	};
	//king
	$.fn.king = function(options){
		var opts = $.extend({},$.fn.king.defaults,options);
		var sObj = {
			_randsix:function(n){
				var param = [],t,thear = [];
				for(var i = 0;i<31;i++){
					param.push(i)
				}
				t = Math.floor(Math.random() * param.length);
				while(thear.length<n){
					i = param[t];
					param.splice(t,1);
					thear.push(i);
					t = Math.floor(Math.random()*param.length)
				}
				return thear;
			},
			_addcon:function(obj,ar,index){
				var sex = ar[index].sex,imgsrc = '';
				if(sex == 'male'){
					imgsrc = opts.male[Math.round(Math.random()*(opts.male.length-1))];
				}else if(sex == 'female'){
					imgsrc = opts.female[Math.round(Math.random()*(opts.female.length-1))];	
				}
				obj.find('.headpic').removeClass().addClass('headpic').addClass(imgsrc)//attr({'src':'/images/v17/index/'+imgsrc});
				obj.find('.name').html(ar[index].name);
				obj.find('.intro').html(ar[index].des);	
			},
			_init:function(obj,ar){
				sObj._addcon(obj,ar)
					
			}
		}
		var pos = sObj._randsix(6)
		return this.each(function(index){
			sObj._addcon($(this),opts.one,pos[index])
		})
	}
	
	$.fn.king.defaults = {
		one:[{'id':1,'name':'比特河谷zd','des':'全区王者，战力第一人，首个弑天套十阶强者','sex':'male'},
			{'id':2,'name':'军军之无敌','des':'气吞万里，九州楚领袖人物，全区战力领跑者，第七届排位赛亚军','sex':'male'},
			{'id':3,'name':'千浪怡陶苑','des':'勇冠三军，第七届段位赛双冠王，首位战力突破200万的大神','sex':'male'},
			{'id':4,'name':'东北旋风刀','des':'大智大勇，五岳强吴领军人物，全区战力大帝','sex':'male'},
			{'id':5,'name':'丿丶芯er灬依依','des':'女中豪杰，征途十大美人翘首，全区战力榜前五绝世女帝','sex':'female'},
			{'id':6,'name':'花ooooo佛','des':'战神出世，“漫步楚”领军人物，排位赛前十强者，冠军热门人选','sex':'female'},
			{'id':7,'name':'其枫丿Xue','des':'低调王者，九州汉领袖人物，第七届排位赛前三强','sex':'male'},
			{'id':8,'name':'逍遥雲天','des':'爽服第一人，当下创世吴之守护神，战力与PK实力并存的大神','sex':'male'},
			{'id':9,'name':'相识丿丶2016','des':'傲视群雄，人气服大神，战力与领导力齐肩，多次赢得圣城战','sex':'male'},
			{'id':10,'name':'飘零君','des':'绝世大帝，200万战力大神，操作犀利，第七届段位排位赛殿军','sex':'male'},
			{'id':11,'name':'风情笑狂','des':'战神出世，龙星十三套第一人，创世吴领袖，漫步楚灵魂','sex':'male'},
			{'id':12,'name':'丶梅川酷紫丶','des':'战力狂人， 200万战力速成大神，人气精英一区燕国领军者','sex':'male'},
			{'id':13,'name':'随缘de王','des':'蛟龙出海，漫步楚领军大神，段位、排位十强座上常客','sex':'male'},
			{'id':14,'name':'无o赖o','des':'英雄出世，五岳第二位战力200万强者，五岳强吴领军人物','sex':'male'},
			{'id':15,'name':'S火星妞妞S','des':'笑傲群雄，傲啸区战神，200万战力威风凛凛，与强楚对抗之主力','sex':'female'},
			{'id':16,'name':'鱼目混珠0011','des':'君临天下，他是楚河汉界唯一的王，本区唯一战力超200万的战神','sex':'male'},
			{'id':17,'name':'紫色d花语','des':'卧龙出世，傲啸200万战力强者，技压群雄，大杀四方','sex':'female'},
			{'id':18,'name':'中创VS666','des':'定海神针，人气精英1区燕领军人，短时间内打造成全区顶级牛号','sex':'male'},
			{'id':19,'name':'丶墨念','des':'睥睨天下，拥全套神器与顶级寒冰麒麟，捍卫烽火创世的荣誉','sex':'male'},
			{'id':20,'name':'缥缈V箭神','des':'神力加身，热血万丈，九州区周国领袖，带领强兵抵御强楚入侵','sex':'male'},
			{'id':21,'name':'风致子','des':'顶级战神，盛名良久，在玉帝时代则称雄一方，常年捍卫创世吴','sex':'male'},
			{'id':22,'name':'易尘頾','des':'乱世枭雄，在人气服的战火中飞速成长，成为守卫燕国之战神','sex':'male'},
			{'id':23,'name':'全真山散人','des':'老牌战神，集战力与操作于一体的老牌名号，多届段位赛夺冠热门人物','sex':'male'},
			{'id':24,'name':'Lovely可儿','des':'骁勇悍将，铁血豪情最强王者之一，豪门、总舵战中战功赫赫','sex':'male'},
			{'id':25,'name':'梦魇iCe残舞','des':'八面威风，横刀立马区的一级战神，带领强汉逐步攻陷本区楚国的城墙','sex':'male'},
			{'id':26,'name':'哥哥基情无限','des':'沉默的雄狮，一直奋战在傲啸的战场上，守卫国家的安稳','sex':'male'},
			{'id':27,'name':'红气鬼画符','des':'老牌战将，烽火群儒大战走来的强者，永保辉煌战绩，段位赛名流','sex':'male'},
			{'id':28,'name':'Magic灬TT','des':'传奇战神，她曾经创立下傲啸史上最强燕，成就傲啸史上传奇战神','sex':'female'},
			{'id':29,'name':'凌云腾空JUN','des':'灭世战神，成名于烽火群儒大战，各大知名赛事均获得不俗表现','sex':'male'},
			{'id':30,'name':'十五品黄山','des':'绝世枭雄，傲视区战力大神，带领傲视宋抗衡强楚','sex':'male'},
			{'id':31,'name':'杭州小太子佣人','des':'巅峰战神荣耀归来，驰骋月明沙场，带领兄弟开启新的纪元','sex':'male'}],
		male:['hp01','hp02','hp05'],
		female:['hp03','hp04']
	}
	
	
	//lunbo
	$.fn.lbShow = function(options){
		var o=$.extend({},$.fn.lbShow.Defaults,options);
		var index=0,cIndex,st,a=$("#"+o.picID),b=$("#"+o.numID),c=a.find("li"),d=b.find("a"),len=c.length,isAuto=true,lB=o.lBtn,rB=o.rBtn,tp=o.totalPage,cp=o.curPage,t,cd = 100;
		var operate={
			init:function(){
				countdown($('.countdown').find('i'),3000);
				a.css({
					width:c.width()*len+"px"
				});	
				if(o.isPage){
					tp.html(len);
					cp.html(1);	
				}
				operate.eventBinding();
				st=setTimeout(operate.moving,o.speed);	
			},
			moving:function(){
				if(isAuto){
					index++;
				}
				if(index==len){
					index=0;	
				}
				if(cp){
					cp.html(index+1);	
				}
						b.find("a:eq("+index+")").addClass("cur").siblings("a").removeClass("cur");
						a.stop().animate({
							left:-c.width()*index
						},{duration:o.aspeed,complete:function(){
						}});
						countdown($('.countdown').find('i'),3000);
				if(isAuto){
					st=setTimeout(operate.moving,o.speed);				
				}
			},
			eventBinding:function(){
				function enterLeaveFunc(event){
					isAuto=false;
					clearTimeout(st);
					if(event.type=="mouseleave"){
						isAuto=true;
						st=setTimeout(operate.moving,o.speed);	
					}		
				}
				a.bind("mouseenter mouseleave",enterLeaveFunc);
				b.bind("mouseenter mouseleave",enterLeaveFunc);	
				d.bind("click",function(event){
					clearTimeout(st);
					index=$(this).index();
					isAuto=false;
					operate.moving();	
				});
			}	
		}
		operate.init();
	}	
	
	$.fn.lbShow.Defaults={
		picID:"viewPager",
		numID:"bannernav",
		animateStyle:"animate", 
		speed:3000,
		aspeed:300,
		isLRBtn:true,
		lBtn:null,
		rBtn:null,
		isPage:false,
		curPage:null,
		totalPage:null,
		easing:"easeInQuart"
	};
	
	$.fn.slider = function(options){
		var defaults = {autoPlay:true,prevNext:false,pagenation:true,pageStyle:"number",interval:4000,speed:400,direction:"upDown"};
		var options = $.extend(defaults,options);
		return this.each(function(){
			var thisObj=$(this),count=thisObj.children().length,currentIndex=0,objWidth = thisObj.innerWidth(),objHeight = thisObj.children().outerHeight(),intervalInit=0;
			var sObj = {
				_resetHtml:function(obj,pagenation,pageStyle,prevNext,direction){
					obj.css({"position":"relative"});
					obj.wrapInner("<div class='sliderWrap'><div class='sliderInner'></div></div>");
					$(".sliderWrap",obj).css({"width":obj.innerWidth(),"height":obj.innerHeight(),"overflow":"hidden"});
					if(direction == "upDown"){
						$(".sliderInner",obj).css({"width":obj.innerWidth(),"height":obj.innerHeight()*count}).children();
					}else if(direction == "leftRight"){
						$(".sliderInner",obj).css({"width":obj.innerWidth()*count,"height":obj.innerHeight()}).children().css({"float":"left"});
					}
					$(".sliderInner",obj).children().each(function(i){
						$(this).addClass("sliderIndex"+i);
					});
					if(pagenation){
						var li = "";
						for(var i = 0; i < count; i++){
							if(pageStyle == "icon"){
								li += "<li class='oc01'></li>";
							}else if(pageStyle == "number"){
								li += "<li class='oc0"+(i+1)+"'></li>";
							}
						};
						obj.after("<ul class='sPagenation'>"+li+"<i class='bgline'></i></ul>");
						$(".sPagenation li:first-child").addClass("cur");
						$(".sPagenation").css("width",count*$(".sPagenation li").outerWidth(true));
					};
					if(prevNext){
						if(direction == "upDown"){
							obj.after("<a href='javascript:void(0)' class='sPrev'>down</a><a href='javascript:void(0)' class='sNext'>up</a>");
						}else if(direction == "leftRight"){
							obj.after("<a href='javascript:void(0)' class='sPrev'></a><a href='javascript:void(0)' class='sNext'></a>");
						}
					};
				},
				_sort:function(index){
					for(var i = index+1; i < count; i++){
						$(".sliderInner").append($(".sliderIndex"+i));
					}
					for(var j = 0; j < currentIndex; j++){
						$(".sliderInner").append($(".sliderIndex"+j));
					}
				},
				_pageNationOn:function(index){
					var p = $(".sPagenation").children();
					p.filter(".cur").removeClass("cur");
					p.eq(index).addClass("cur");
				},
				_activeLeft:function(speed,index){
					var _t = this;
					_t._pageNationOn(index);
					$(".sliderInner").stop(true,true).animate({marginLeft:parseInt(-objWidth)+"px"},speed,function(){
						$(this).css({marginLeft:0}).children(":first").appendTo($(".sliderInner"));
						_t._sort(currentIndex);	
					});
				},
				_activeRight:function(speed,index){
					var _t = this;
					_t._pageNationOn(index);
					$(".sliderInner").stop(true,true).animate({marginLeft:parseInt(-objWidth)+"px"}).children(":last").prependTo($(".sliderInner"));
					$(".sliderInner").stop(true,true).animate({marginLeft:"0px"},speed,function(){
						_t._sort(currentIndex);	
					});
				},
				_activeUp:function(speed,index){
					var _t = this;
					_t._pageNationOn(index);
					$(".sliderInner").stop(true,true).animate({marginTop:parseInt(-objHeight)+"px"},speed,function(){
						$(this).css({marginTop:0}).children(":first").appendTo($(".sliderInner"));
						_t._sort(currentIndex);	
					});
				},
				_activeDown:function(speed,index){
					var _t = this;
					_t._pageNationOn(index);
					$(".sliderInner").stop(true,true).animate({marginTop:parseInt(-objHeight)+"px"}).children(":last").prependTo($(".sliderInner"));
					$(".sliderInner").stop(true,true).animate({marginTop:"0px"},speed,function(){
						_t._sort(currentIndex);	
					});
				},
				_prevNext:function(obj,speed,direction){
					var _t = this;
					$(".sNext",obj.parent()).bind({
						"click":function(){
							var temp = currentIndex;
							currentIndex++;
							if(currentIndex > count-1) currentIndex = 0; 
							$(".sliderInner").children(".sliderIndex"+temp).after($(".sliderInner").children(".sliderIndex"+currentIndex));
							if(direction == "upDown"){
								_t._activeUp(speed,currentIndex);
							}else if(direction == "leftRight"){
								_t._activeLeft(speed,currentIndex);
							}
						}
					});
					$(".sPrev",obj.parent()).bind({
						"hover":function(){
							currentIndex--;
							if(currentIndex < 0) currentIndex = count-1;
							$(".sliderInner").append($(".sliderInner").children(".sliderIndex"+currentIndex));
							if(direction == "upDown"){
								_t._activeDown(speed,currentIndex);
							}else if(direction == "leftRight"){
								_t._activeRight(speed,currentIndex);
							}
						}
					});
				},
				_autoPlay:function(obj,speed,interval,direction){
					var _t = this;
					intervalInit = setInterval(function(){
						currentIndex++;
						if(currentIndex > parseInt(count-1)) currentIndex = 0;
						if(direction == "upDown"){
							_t._activeUp(speed,currentIndex);
						}else if(direction == "leftRight"){
							_t._activeLeft(speed,currentIndex);
						}
					},interval);
					obj.parent().hover(
						function(){clearInterval(intervalInit)}, 
						function(){intervalInit = setInterval(function(){
							currentIndex++;
							if(currentIndex > parseInt(count-1)) currentIndex = 0;
							if(direction == "upDown"){
								_t._activeUp(speed,currentIndex);
							}else if(direction == "leftRight"){
								_t._activeLeft(speed,currentIndex);
							}
						},interval);}
					);
				},
				_pageActive:function(obj,speed,direction){
					var _t = this;
					$(".sPagenation li").bind("click",function(){
						var pageIndex = parseInt($(this).index());
						if(pageIndex == currentIndex) return;
						if(pageIndex > currentIndex){
							$(".sliderInner").children(":first").after($(".sliderInner").children(".sliderIndex"+pageIndex));
							currentIndex = pageIndex;
							if(direction == "upDown"){
								_t._activeUp(speed,currentIndex);
							}else if(direction == "leftRight"){
								_t._activeLeft(speed,currentIndex);
							}
						}else{
							$(".sliderInner").append($(".sliderInner").children(".sliderIndex"+pageIndex));
							currentIndex = pageIndex;
							if(direction == "upDown"){
								_t._activeDown(speed,currentIndex);
							}else if(direction == "leftRight"){
								_t._activeRight(speed,currentIndex);
							}
						}				
					});	
				},
				init:function(opt,obj){
					this._resetHtml(obj,opt.pagenation,opt.pageStyle,opt.prevNext,opt.direction);
					if(opt.autoPlay){
						this._autoPlay(obj,opt.speed,opt.interval,opt.direction);
					};
					if(opt.prevNext){
						this._prevNext(obj,opt.speed,opt.direction);
					}
					if(opt.pagenation){
						this._pageActive(obj,opt.speed,opt.direction);
					}
				}
			}
			sObj.init(options,thisObj);
		});
	};
	
	//hoverplus
	$.fn.hoverpulse = function(options) {
    if (this.length == 0) {
        if (!$.isReady && this.selector) {
            var s = this.selector, c = this.context;
            $(function() {
                $(s,c).hoverpulse(options);
            });
        }
        return this;
    }    
	var opts = $.extend({}, $.fn.hoverpulse.defaults, options);
	this.parent().css({ position: 'relative' });
	this.css({ position: 'absolute', top: 0, left: 0 });
	this.each(function() {
		var $this = $(this);
		var w = $this.width(), h = $this.height();
		$this.data('http://www.hellowtlbb.top/js/hoverpulse.size', { w: parseInt(w), h: parseInt(h) });
	});
	return this.hover(
		function() {
			var $this = $(this);
			$this.parent().css('z-index', opts.zIndexActive);
			
			var size = $this.data('http://www.hellowtlbb.top/js/hoverpulse.size');
			var w = size.w, h = size.h;
			$this.stop().animate({ 
				top:  ('-'+opts.size+'px'), 
				left: ('-'+opts.size+'px'), 
				height: (h+2*opts.size)+'px', 
				width:	(w+2*opts.size)+'px' 
			}, opts.speed);
		},
		function() {
			var $this = $(this);
			var size = $this.data('http://www.hellowtlbb.top/js/hoverpulse.size');
			var w = size.w, h = size.h;
			
			$this.stop().animate({ 
				top:  0, 
				left: 0, 
				height: (h+'px'), 
				width:	(w+'px') 
			}, opts.speed, function() {
				$this.parent().css('z-index', opts.zIndexNormal);
			});
		}
	);
};

$.fn.hoverpulse.defaults = {
	size:  5,
	speed: 200,
	zIndexActive: 100,
	zIndexNormal: 1
};


})(jQuery)


















uniform sampler2D reflection,transmission;
uniform bool reflectScene;
varying vec3 world;
varying vec4 clip;
void main(){
  vec3 dir=normalize(cameraPosition-world);
  float range=length(cameraPosition-world);
  vec2 local=world.xz-vec2(0.,-82.28);
  float s=dot(local,vec2(.8,.6)),v=dot(local,vec2(-.6,.8));
  vec2 p=world.xz;
  float churn=step(.55,s)*(1.-step(25.46,s))*step(.3,v)*exp(-.19*max(0.,v-1.6));
  vec2 drift=mix(vec2(-.12,.52),vec2(-.42,.34),smoothstep(8.,65.,p.x)*smoothstep(-52.,24.,p.y));
  vec2 flow=p-time*drift;
  vec2 ripples=vec2(noise(flow*vec2(1.7,4.2)),noise(flow.yx*vec2(4.1,2.1)+12.))-.5;
  vec2 small=vec2(noise(flow*vec2(4.,12.)+time*.68),noise(flow.yx*vec2(8.,4.)-time*.43))-.5;
  vec2 waves=(ripples*.089+small*.053)*(1.-.77*smoothstep(8.,56.,range));
  waves+=.035*sin(p.yx*vec2(1.95,1.48)+sin(p*2.1+time*.39)+time*vec2(-1.,1.));
  waves+=churn*small*.37;
  vec3 normal=normalize(vec3(waves.x,1.,waves.y));
  vec2 uv=clip.xy/clip.w*.5+.5;
  float facing=clamp(dot(dir,normal),0.,1.);
  vec2 uvMirror=vec2(uv.x,1.-uv.y)+waves*vec2(.24,.43);
  vec3 reflected=vec3(.33,.56,.69);
  if(reflectScene)reflected=texture2D(reflection,clamp(uvMirror,.002,.998)).rgb;
  vec3 below=texture2D(transmission,clamp(uv+waves*.088,.001,.999)).rgb;
  float fresnel=.12+.88*pow(1.-facing,3.8);
  vec3 c=mix(mix(below,vec3(.016,.143,.169),.09+.74*pow(1.-facing,2.)),reflected*vec3(.86,.95,1.),fresnel);
  vec3 sun=normalize(vec3(-.44,.78,.26));
  float highlight=max(0.,dot(reflect(-dir,normal),sun));
  c+=vec3(3.9,3.06,2.2)*pow(highlight,420.);
  float foam=churn*(.8+1.24*noise(flow*3.1)+.86*noise(flow*12.));
  c=mix(c,vec3(.83,.94,.94),smoothstep(.7,1.84,foam));
  if(!gl_FrontFacing){
    float angle=dot(normal,-dir);
    vec3 air=texture2D(transmission,clamp(uv+waves*.62,.005,.995)).rgb;
    vec3 surface=mix(vec3(.029,.105,.114),air*vec3(.82,1.,1.)+.085,smoothstep(.55,.75,angle));
    surface+=.091*ripples.x+.06*small.y;
    c=submerged(surface,world);
  }
  gl_FragColor=vec4(c,1.);
  #include <colorspace_fragment>
}
